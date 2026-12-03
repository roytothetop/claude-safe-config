# Claude Safe Profile (iOS & Android)

面向 iPhone **Shadowrocket（小火箭）** 与安卓 **FlClash / Clash Meta for Android** 的独立防泄露配置，用于配合静态住宅 IP 访问高风控海外服务。不会覆盖日常原有配置，用完可随时切回。

## 核心防护项

- **IPv6 防泄露**：iOS 端关闭 `ipv6` / `prefer-ipv6`；安卓 Mihomo 端显式设置 `ipv6: false` 与 `dns.ipv6: false`，避免本地运营商或中转 IPv6 泄露。
- **DNS 防泄露**：强制使用加密远程 DoH（`https://1.1.1.1/dns-query`、`tcp://1.1.1.1`），iOS 端禁用系统 DNS 回落（`dns-fallback = false`、`dns-direct-system = false`），安卓端启用 `enhanced-mode: fake-ip` 与 `respect-rules: true`（`proxy: DIRECT` 保障订阅拉取不死锁）。
- **WebRTC / UDP 防泄露**：静态出口强制 `udp: false` / `udp=0`，并禁止非 53 端口的 UDP 流量（iOS `udp-policy-not-supported-behaviour = REJECT`；安卓 `AND,((NETWORK,UDP),(NOT,((DST-PORT,53)))),REJECT`）。
- **全量强制出海**：仅放行私有局域网 IP 段，其余 100% 流量强制走静态住宅出口（iOS `FINAL,PROXY`；安卓 `MATCH,🎯 静态出口`），无漏网风控域名。

## 双端自适应配置页（GitHub Pages）

- 扫码 / 浏览器打开（自动识别 iPhone / 安卓系统）：https://roytothetop.github.io/claude-safe-config/

## 远程直链（jsDelivr CDN）

- **iPhone 小火箭（Shadowrocket `.conf`）**：
  - 最新版：`https://cdn.jsdelivr.net/gh/roytothetop/claude-safe-config@main/claude-safe.conf`
  - 固定版本：`https://cdn.jsdelivr.net/gh/roytothetop/claude-safe-config@v1.1.0/claude-safe.conf`（`@v1.0.0` 链接保持兼容）
- **安卓 FlClash / Clash Meta（通用防泄露 YAML 模板）**：
  - 最新版：`https://cdn.jsdelivr.net/gh/roytothetop/claude-safe-config@main/claude-safe-clash.yaml`
  - 固定版本：`https://cdn.jsdelivr.net/gh/roytothetop/claude-safe-config@v1.1.0/claude-safe-clash.yaml`
- **安卓 FlClash（覆写脚本，直接复用现有手机订阅）**：
  - 最新版：`https://cdn.jsdelivr.net/gh/roytothetop/claude-safe-config@main/claude-safe-override.js`
  - 固定版本：`https://cdn.jsdelivr.net/gh/roytothetop/claude-safe-config@v1.1.0/claude-safe-override.js`
