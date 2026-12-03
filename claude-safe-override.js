// ClaudeVault FlClash Anti-Leak Override Script
// 用法：在 FlClash「工具 -> 脚本」新建或通过 URL 导入本脚本，修改下方 STATIC_EXIT 为你的静态住宅 IP，
// 再在现有手机机场订阅卡片的「覆写 / 脚本」中勾选启用即可复用原有手机节点作为前置中转。

const STATIC_EXIT = {
  name: "🇺🇸 静态住宅出口",
  type: "socks5", // 可选: "socks5" | "http"
  server: "请替换为静态IP地址",
  port: 10808,
  username: "请替换为用户名",
  password: "请替换为密码",
  udp: false,
  chainMode: true, // true: 走手机现有机场前置中转; false: 直连静态 IP
};

const PRE_GROUP_NAME = "🚀 前置中转";
const EXIT_GROUP_NAME = "🎯 静态出口";
const DUMMY_PATTERNS = [
  "到期",
  "剩余",
  "流量",
  "官网",
  "expire",
  "traffic",
  "sync:",
  "reset",
  "重置",
  "网址",
  "群组",
];

function isDummyOrReserved(name) {
  if (!name) return true;
  const trimmed = String(name).trim();
  if (
    !trimmed ||
    trimmed === PRE_GROUP_NAME ||
    trimmed === EXIT_GROUP_NAME ||
    trimmed === STATIC_EXIT.name ||
    trimmed === "DIRECT" ||
    trimmed === "REJECT"
  ) {
    return true;
  }
  const lower = trimmed.toLowerCase();
  return DUMMY_PATTERNS.some((pat) => lower.includes(pat));
}

function main(config) {
  const next = config && typeof config === "object" ? config : {};
  const rawProxies = Array.isArray(next.proxies) ? next.proxies : [];
  const providerKeys =
    next["proxy-providers"] && typeof next["proxy-providers"] === "object"
      ? Object.keys(next["proxy-providers"])
      : [];

  const preNodes = [];
  const cleanedProxies = [];

  for (const proxy of rawProxies) {
    if (!proxy || typeof proxy !== "object") continue;
    const name = typeof proxy.name === "string" ? proxy.name.trim() : "";
    if (isDummyOrReserved(name)) continue;
    cleanedProxies.push(Object.assign({}, proxy, { name }));
    preNodes.push(name);
  }

  const hasPreRoute = preNodes.length > 0 || providerKeys.length > 0;
  const staticNode = {
    name: STATIC_EXIT.name,
    type: STATIC_EXIT.type === "http" ? "http" : "socks5",
    server: STATIC_EXIT.server,
    port: Number(STATIC_EXIT.port) || 10808,
    udp: Boolean(STATIC_EXIT.udp),
  };

  if (STATIC_EXIT.username) {
    staticNode.username = STATIC_EXIT.username;
  }
  if (STATIC_EXIT.password) {
    staticNode.password = STATIC_EXIT.password;
  }
  if (STATIC_EXIT.chainMode && hasPreRoute) {
    staticNode["dialer-proxy"] = PRE_GROUP_NAME;
  }

  cleanedProxies.push(staticNode);

  next.mode = "rule";
  next.ipv6 = false;
  next["unified-delay"] = true;

  next.dns = {
    enable: true,
    ipv6: false,
    "enhanced-mode": "fake-ip",
    "fake-ip-range": "198.18.0.1/16",
    "respect-rules": true,
    "default-nameserver": ["223.5.5.5", "119.29.29.29", "1.1.1.1"],
    "direct-nameserver": ["223.5.5.5", "119.29.29.29"],
    "proxy-server-nameserver": [
      "https://223.5.5.5/dns-query",
      "223.5.5.5",
      "https://1.1.1.1/dns-query",
    ],
    nameserver: ["https://1.1.1.1/dns-query", "tcp://1.1.1.1"],
  };

  const preGroup = {
    name: PRE_GROUP_NAME,
    type: "select",
  };
  if (preNodes.length > 0) {
    preGroup.proxies = preNodes;
  }
  if (providerKeys.length > 0) {
    preGroup.use = providerKeys;
  }
  if (!preGroup.proxies && !preGroup.use) {
    preGroup.proxies = ["DIRECT"];
  }

  next.proxies = cleanedProxies;
  next["proxy-groups"] = [
    {
      name: EXIT_GROUP_NAME,
      type: "select",
      proxies: [STATIC_EXIT.name],
    },
    preGroup,
  ];

  next.rules = [
    "IP-CIDR,192.168.0.0/16,DIRECT,no-resolve",
    "IP-CIDR,10.0.0.0/8,DIRECT,no-resolve",
    "IP-CIDR,172.16.0.0/12,DIRECT,no-resolve",
    "IP-CIDR,127.0.0.0/8,DIRECT,no-resolve",
    "AND,((NETWORK,UDP),(NOT,((DST-PORT,53)))),REJECT",
    `MATCH,${EXIT_GROUP_NAME}`,
  ];

  return next;
}
