# Claude Safe Profile for Shadowrocket

面向 iPhone Shadowrocket（小火箭）的独立防泄露配置文件，用于配合静态住宅 IP 订阅或访问高风控海外服务。不会覆盖用户原有的 `default.conf`，用完可随时切回。

## 核心防护项
- `ipv6 = false` / `prefer-ipv6 = false`：彻底关闭 IPv6，避免国内运营商或代理 IPv6 泄露
- `dns-server = https://1.1.1.1/dns-query, 1.1.1.1` + `dns-fallback = false` + `dns-direct-system = false`：禁用系统 DNS 回落，杜绝国内运营商 DNS 泄露
- `udp-policy-not-supported-behaviour = REJECT`：节点关闭 UDP 转发时直接拒绝 UDP，杜绝 WebRTC STUN 真实 IP 泄露
- `FINAL,PROXY`：仅放行局域网，其余流量 100% 强制走代理出口

## 远程直链（jsDelivr CDN）
- 最新版：`https://cdn.jsdelivr.net/gh/roytothetop/claude-safe-config@main/claude-safe.conf`
- 固定版本：`https://cdn.jsdelivr.net/gh/roytothetop/claude-safe-config@v1.0.0/claude-safe.conf`

## Shadowrocket 一键导入链接（用 iPhone 系统相机扫码或 Safari 打开）
```text
shadowrocket://config/add?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2Froytothetop%2Fclaude-safe-config%40v1.0.0%2Fclaude-safe.conf
```

## 使用步骤
1. **方式 A（推荐，一键导入）**：用 iPhone **系统相机** 扫描二维码（或 Safari 打开上方链接）→ 弹提示「在 Shadowrocket 中打开」→ 自动下载到「配置」页的 **远程文件** 中 → 点击 `claude-safe.conf` → **使用配置**。
2. **方式 B（手动粘贴，100% 通用）**：打开小火箭底部 **「配置」** → 右上角 **`+`** → 粘贴直链 `https://cdn.jsdelivr.net/gh/roytothetop/claude-safe-config@v1.0.0/claude-safe.conf` → 点 **下载** → 点击 `claude-safe.conf` → **使用配置**。
3. 首页选择你的静态住宅 IP（链式节点），保持全局路由为 **配置** 或 **代理**，重连开关。
4. 使用完成后，在「配置」页点回自己原来的 `default.conf` → **使用配置** 即可无缝恢复日常规则。
