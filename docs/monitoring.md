# 站外监控与邮件告警

在一台独立于官网服务器的 Linux 主机上运行，避免官网宕机时监控一起停掉。需要 Python 3.10+、systemd，以及支持 SMTP over TLS（465 端口）的发信账号。无需安装第三方包，也不用改网站、nginx、pm2 或 GitHub Actions。

## 检查范围

每 5 分钟向 `https://aisafety-cn.com` 发两次 GET 请求。单次网络读写超时为 15 秒，响应上限为 4 MiB。检查 TLS 证书，不跟随重定向。

- `/` 应返回 HTTP 200，包含一级标题和 `id="events"`。如果以后调整首页结构，请同步检查这两个标记。
- `/api/events` 应返回 HTTP 200、`success: true`，且 `data` 中至少有一条带标题和日期的记录。列表含往期活动，暂无新活动不影响检查。接口回退到旧缓存并返回 `success: false` 时也会告警。

两个地址分别计数。连续两次失败后发一封异常邮件，故障持续时不重复发送，首次恢复时再发一封。整站中断时可能收到两封异常邮件。状态保存在 `/var/lib/ocasc-monitor`，重启后保留。SMTP 失败会记录错误，下次检查时若仍需通知就重试。检查时间使用 UTC。

## 启用

先在监控主机的仓库根目录验证。第一条只用模拟数据，第二条只读访问官网，不写状态、不发邮件。

```sh
python3 -B scripts/test_monitor_site.py
python3 scripts/monitor_site.py --check
```

确认两行均为 `OK`。安装脚本和定时器，首次创建配置文件时限制为仅 root 可读写。

```sh
sudo install -D -m 0644 scripts/monitor_site.py /opt/ocasc-monitor/monitor_site.py
sudo install -m 0644 scripts/ocasc-monitor.service scripts/ocasc-monitor.timer /etc/systemd/system/
sudo touch /etc/ocasc-monitor.env
sudo chmod 600 /etc/ocasc-monitor.env
sudoedit /etc/ocasc-monitor.env
```

按下列格式填写实际值。使用专用发信凭据，将收件人指定为一个值班邮箱或邮件组。请勿把配置文件提交到仓库。

```ini
SMTP_HOST=smtp.example.org
SMTP_USER=monitor@example.org
SMTP_PASSWORD='replace-with-app-password'
SMTP_FROM=monitor@example.org
ALERT_TO=ops@example.org
```

用下面的命令发送**一封真实测试邮件**，确认值班邮箱收到后再启用定时器。测试不会读取或更改故障状态。

```sh
sudo systemd-run --wait --pipe --collect -p DynamicUser=yes \
  -p EnvironmentFile=/etc/ocasc-monitor.env \
  /usr/bin/python3 -I /opt/ocasc-monitor/monitor_site.py --test-mail
sudo systemctl daemon-reload
sudo systemctl enable --now ocasc-monitor.timer
systemctl list-timers ocasc-monitor.timer
sudo journalctl -u ocasc-monitor.service -n 20
```

## 排查与停用

- `--check` 在探测失败时退出码为 1。定时运行时，网站故障由脚本计数和发信，脚本正常处理完毕返回 0。配置、状态文件或发信异常会以非零状态退出。可用 `journalctl` 查看最近的检查和错误类型。
- 监控主机或发信服务中断时邮件可能无法送达。请定期核对定时器运行记录和测试邮件。更新凭据后下一轮会自动读取。
- 每台站点只需启用一份定时器。请勿并发运行多个共用同一状态目录的进程。停用时执行 `sudo systemctl disable --now ocasc-monitor.timer`，不影响官网。
