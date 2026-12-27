"""One external check per invocation. See docs/monitoring.md for the timer."""
import argparse
import http.client
import json
import os
import smtplib
import ssl
import sys
from datetime import datetime, timezone
from email.message import EmailMessage
from pathlib import Path

HOST = "aisafety-cn.com"
TARGETS = {"/": "home.json", "/api/events": "events.json"}
MAX_BYTES = 4 * 1024 * 1024
THRESHOLD = 2


def check(path):
    """Return a short diagnostic without recording response bodies."""
    conn = http.client.HTTPSConnection(HOST, timeout=15)
    try:
        conn.request("GET", path, headers={"User-Agent": "OCASC-uptime/1.0"})
        response = conn.getresponse()
        if response.status != 200:
            return f"HTTP {response.status}"
        body = response.read(MAX_BYTES + 1)
        if len(body) > MAX_BYTES:
            return "response too large"
        if path == "/":
            if b"<h1" not in body or b'id="events"' not in body:
                return "missing homepage heading or events section"
        else:
            result = json.loads(body)
            if not isinstance(result, dict) or result.get("success") is not True:
                return "events API reported failure"
            # This feed includes archived events even when none are upcoming.
            events = result.get("data")
            if not isinstance(events, list) or not any(
                isinstance(event, dict) and event.get("title") and event.get("date")
                for event in events
            ):
                return "no usable event records"
    except (OSError, http.client.HTTPException, ValueError) as exc:
        return type(exc).__name__
    finally:
        conn.close()
    return None


def send_mail(subject, body):
    msg = EmailMessage()
    msg["From"] = os.environ["SMTP_FROM"]
    msg["To"] = os.environ["ALERT_TO"]
    msg["Subject"] = f"[OCASC] {subject}"
    msg.set_content(body)
    with smtplib.SMTP_SSL(
        os.environ["SMTP_HOST"], 465, timeout=15, context=ssl.create_default_context()
    ) as smtp:
        smtp.login(os.environ["SMTP_USER"], os.environ["SMTP_PASSWORD"])
        smtp.send_message(msg)


def update(path, error, state_file):
    # Only record a notification after SMTP accepts it. A failed delivery
    # leaves the last observation on disk for the next timer run.
    state = json.loads(state_file.read_text()) if state_file.exists() else {}
    now = datetime.now(timezone.utc).isoformat(timespec="seconds")
    url = f"https://{HOST}{path}"
    if error:
        state.setdefault("since", now)
        state["failures"] = state.get("failures", 0) + 1
        if state["failures"] >= THRESHOLD and not state.get("alerted"):
            send_mail(
                f"异常 {path}",
                f"{url}\n首次异常 {state['since']}\n"
                f"连续 {state['failures']} 次检查失败\n最近一次 {now}  {error}",
            )
            state["alerted"] = True
    elif state:
        if state.get("alerted"):
            send_mail(f"恢复 {path}", f"{url}\n首次异常 {state['since']}\n恢复时间 {now}")
        state = {}
    else:
        return

    temp = state_file.with_suffix(".tmp")
    temp.write_text(json.dumps(state))
    temp.replace(state_file)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--check", action="store_true", help="probe only, no mail or state")
    mode.add_argument("--test-mail", action="store_true", help="send a single test message")
    mode.add_argument("--state-dir", type=Path, help="run with persistent alert state")
    args = parser.parse_args()
    if not args.check:
        for key in ("SMTP_HOST", "SMTP_USER", "SMTP_PASSWORD", "SMTP_FROM", "ALERT_TO"):
            if not os.environ.get(key):
                parser.error(f"missing {key}")
    if args.test_mail:
        try:
            send_mail("监控测试", "这是一封测试邮件，未触发故障告警。")
            return 0
        except (OSError, ValueError) as exc:
            parser.error(f"test mail failed: {type(exc).__name__}")
    if args.state_dir:
        args.state_dir.mkdir(mode=0o700, parents=True, exist_ok=True)

    status = 0
    for path, filename in TARGETS.items():
        error = check(path)
        print(f"{path} {error or 'OK'}", flush=True)
        if args.check:
            if error:
                status = 1
            continue
        try:
            update(path, error, args.state_dir / filename)
        except (OSError, ValueError) as exc:
            print(f"{path} monitor error: {type(exc).__name__}", file=sys.stderr)
            status = 2
    return status


if __name__ == "__main__":
    sys.exit(main())
