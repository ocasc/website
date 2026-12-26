"""Offline tests. Run python3 -B scripts/test_monitor_site.py."""
import io
import os
import smtplib
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path
from unittest.mock import patch

import monitor_site as monitor


class ProbeTests(unittest.TestCase):
    def setUp(self):
        https = patch("http.client.HTTPSConnection")
        self.connection = https.start().return_value
        self.addCleanup(https.stop)
        self.response = self.connection.getresponse.return_value
        self.response.status = 200

    def test_home(self):
        self.response.read.return_value = b'<h1>OCASC</h1><section id="events">'
        self.assertIsNone(monitor.check("/"))
        self.response.read.return_value = b"<h1>Maintenance</h1>"
        self.assertTrue(monitor.check("/"))

    def test_events(self):
        self.response.read.return_value = b'{"success":true,"data":[{"title":"Talk","date":"2025/01/01"}]}'
        self.assertIsNone(monitor.check("/api/events"))
        for body in (b'{"success":false,"data":[{"title":"old","date":"x"}]}',
                     b'{"success":true,"data":[]}', b'{"success":true,"data":[null]}',
                     b'[]', b'not json'):
            with self.subTest(body=body):
                self.response.read.return_value = body
                self.assertTrue(monitor.check("/api/events"))

    def test_redirect_and_server_error(self):
        for code in (301, 503):
            self.response.status = code
            self.assertEqual(monitor.check("/"), f"HTTP {code}")

    def test_timeout(self):
        self.connection.request.side_effect = TimeoutError()
        self.assertEqual(monitor.check("/"), "TimeoutError")
        self.connection.close.assert_called_once()


class NotificationTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.directory = directory.name
        self.run_args = ["monitor", "--state-dir", self.directory]
        env = patch.dict(os.environ, {
            "SMTP_HOST": "smtp.example.org", "SMTP_USER": "user", "SMTP_PASSWORD": "test",
            "SMTP_FROM": "from@example.org", "ALERT_TO": "to@example.org",
        })
        env.start()
        self.addCleanup(env.stop)
        smtp = patch("smtplib.SMTP_SSL")
        self.smtp = smtp.start().return_value.__enter__.return_value
        self.addCleanup(smtp.stop)

    def tick(self, home=None, events=None, args=None):
        with patch("sys.argv", args or self.run_args), patch.object(
            monitor, "check", side_effect=[home, events]
        ), redirect_stdout(io.StringIO()), redirect_stderr(io.StringIO()):
            return monitor.main()

    def subjects(self):
        return [call.args[0]["Subject"] for call in self.smtp.send_message.call_args_list]

    def test_transient_failure_and_reset(self):
        self.tick("timeout")
        self.tick()
        self.tick("HTTP 503")
        self.assertEqual(self.subjects(), [])

    def test_independent_alerts_and_recovery(self):
        self.tick("timeout")
        self.tick("timeout", "empty")
        self.tick("timeout", "empty")
        self.tick(None, "empty")
        self.tick()
        self.tick()
        self.assertEqual(self.subjects(), [
            "[OCASC] 异常 /", "[OCASC] 异常 /api/events",
            "[OCASC] 恢复 /", "[OCASC] 恢复 /api/events",
        ])

    def test_failed_alert_and_recovery_are_retried(self):
        self.tick("timeout")
        self.smtp.send_message.side_effect = [smtplib.SMTPException(), None, OSError(), None]
        self.assertEqual(self.tick("timeout"), 2)
        self.assertEqual(self.tick("timeout"), 0)
        self.assertEqual(self.tick(), 2)
        self.assertEqual(self.tick(), 0)
        self.tick()
        self.assertEqual(self.subjects(), [
            "[OCASC] 异常 /", "[OCASC] 异常 /", "[OCASC] 恢复 /", "[OCASC] 恢复 /",
        ])

    def test_read_only_probe(self):
        with patch.dict(os.environ, {}, clear=True):
            self.assertEqual(self.tick("timeout", args=["monitor", "--check"]), 1)
            self.assertEqual(self.tick(args=["monitor", "--check"]), 0)
        self.assertEqual(self.subjects(), [])
        self.assertEqual(list(Path(self.directory).iterdir()), [])

    def test_missing_mail_config_stops_before_probe(self):
        with patch.dict(os.environ, {"SMTP_PASSWORD": ""}), self.assertRaises(SystemExit) as err:
            self.tick("timeout")
        self.assertEqual(err.exception.code, 2)
        self.assertEqual(list(Path(self.directory).iterdir()), [])

    def test_test_mail(self):
        self.assertEqual(self.tick(args=["monitor", "--test-mail"]), 0)
        self.assertEqual(self.subjects(), ["[OCASC] 监控测试"])
        msg = self.smtp.send_message.call_args.args[0]
        self.assertEqual(msg["To"], "to@example.org")
        self.assertEqual(list(Path(self.directory).iterdir()), [])


if __name__ == "__main__":
    unittest.main()
