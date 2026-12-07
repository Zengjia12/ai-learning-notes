# 把 DeepSeek 配置到 Codex 里

Codex 是 OpenAI 的编程助手，CLI、桌面端、VS Code 扩展三个客户端**共用同一份配置文件** `~/.codex/config.toml`。Codex 通过 Responses API 和模型通信，而 DeepSeek 原生支持这个协议，所以可以直接把 Codex 的模型提供方指向 DeepSeek，用 `sk-` 开头的 API Key 计费。

配好之后，你相当于用 DeepSeek 的价格，享受 Codex 这个 agent 的工具调用能力——能读写文件、跑命令、改代码。

## 第 0 步：拿到 API Key

1. 打开 [platform.deepseek.com](https://platform.deepseek.com)，注册 / 登录
2. 进入「API Keys」页面，点「创建 API Key」
3. 复制那串 `sk-` 开头的字符串

::: danger Key 只显示一次
弹窗关掉就再也看不到了，只能重新生成。先粘到记事本里存好，再关弹窗。
另外：这个 Key 等同于你的账户密码，**绝对不要**提交到 GitHub。后面会讲 `.gitignore`。
:::

账户里需要有余额才能调用，充值入口在同一控制台。

## 第 1 步：确认 Codex 已安装

```bash
npm install -g @openai/codex
codex --version
```

要求 0.164 或更高版本（新版本才支持独立的 web search 能力）。

然后**至少启动一次** `codex`，让它生成 `~/.codex` 目录。Windows 上这个目录其实是：

```
C:\Users\你的用户名\.codex\
```

配完之后这里会有 `config.toml`、`models.json`、`auth.json` 等文件。

## 方案 A：一键脚本（推荐新手）

官方提供的配置脚本会自动备份旧配置、写入模型目录、改好 `config.toml`。

**Windows（PowerShell）：**

```powershell
irm https://cdn.deepseek.com/api-docs/codex-deepseek-setup-en.ps1 | iex
```

**macOS / Linux：**

```bash
bash <(curl -fsSL https://cdn.deepseek.com/api-docs/codex-deepseek-setup-en.sh)
```

启动后是一个菜单：

| 选项 | 含义 |
| --- | --- |
| 1 | 配置 `deepseek-flash`（更快、支持图片输入） |
| 2 | 配置 `deepseek-v4-pro`（推理更深，适合复杂重构） |
| 9 | 恢复默认 Codex 配置，移除 DeepSeek 设置 |

第一次运行会让你输入 API Key。脚本做的事：

1. 把已有的 `config.toml` 备份到 `~/.codex/backup-deepseek/`
2. 写入 `~/.codex/models.json`，声明 DeepSeek 模型的上下文长度、支持的推理档位、工具调用格式
3. 更新 `config.toml`，加入 provider、web search、桌面端推理档位等设置
4. 做完整性检查，通过后才替换当前配置

::: tip 脚本是"非破坏性"的
它保留你原有的 MCP 服务器配置和项目信任列表。就算配坏了，选 9 就能恢复，或者直接从备份目录把 `config.toml` 拷回来。所以放心跑。
:::

## 方案 B：手动编辑配置

想搞清楚每个字段在干什么，就手动配。需要写两个文件。

### 文件一：`~/.codex/models.json`

这个文件告诉 Codex「DeepSeek 这个模型长什么样」。核心是 `input_modalities` 里包含 `image`，Codex 才知道这个模型能看图。完整内容较长，从官方文档页面复制最稳妥，关键结构是：

```json
{
  "models": [
    {
      "id": "deepseek-flash",
      "display_name": "DeepSeek Flash",
      "context_window": 128000,
      "input_modalities": ["text", "image"],
      "supported_reasoning_efforts": ["low", "medium", "high"]
    }
  ]
}
```

### 文件二：`~/.codex/config.toml`

```toml
model = "deepseek-flash"
model_provider = "deepseek"
preferred_auth_method = "apikey"
forced_login_method = "api"
model_reasoning_effort = "high"
show_raw_agent_reasoning = true
suppress_unstable_features_warning = true
model_catalog_json = "~/.codex/models.json"

[features]
standalone_web_search = true

[model_providers.deepseek]
name = "deepseek"
base_url = "https://api.deepseek.com/"
wire_api = "responses"
experimental_bearer_token = "sk-你的APIKey"
supports_standalone_web_search = true

[desktop]
enabled-reasoning-efforts = ["low", "medium", "high", "xhigh", "ultra", "max"]
```

字段逐个解释一遍，出问题时才好定位：

| 字段 | 作用 |
| --- | --- |
| `model` | 默认模型，必须是 `models.json` 里声明过的 id |
| `model_provider` | 对应下面 `[model_providers.xxx]` 的 id |
| `preferred_auth_method` / `forced_login_method` | 用 API Key 认证，跳过 ChatGPT 账号登录 |
| `model_reasoning_effort` | 推理档位，越高越聪明但越慢越贵 |
| `show_raw_agent_reasoning` | 显示原始思考过程，CLI 里按 `Ctrl + T` 查看 |
| `suppress_unstable_features_warning` | 关掉"启用了不稳定功能"的黄色警告 |
| `model_catalog_json` | 模型元数据文件路径 |
| `base_url` | DeepSeek API 地址，注意结尾的斜杠 |
| `wire_api` | 通信协议，必须是 `"responses"` |
| `experimental_bearer_token` | 你的 API Key |

::: danger 两个高频错误
**1. `suppress_unstable_features_warning` 位置错了。** 它必须写在**顶层**，也就是第一个 `[section]` 之前。写在 `[features]` 下面会被当成 features 的子项，直接导致启动报错。

**2. `base_url` 结尾少斜杠。** 写 `https://api.deepseek.com` 有时候能跑，但标准写法是带 `/`。如果报 404，先检查这里。

另外：如果你原来配置里有顶层的 `web_search` 设置，要删掉，否则和脚本写入的 `[features]` 配置冲突。
:::

## 第 2 步：验证

进任意项目目录，启动：

```bash
cd /path/to/your-project
codex
```

**看启动 banner 显示的是不是 `deepseek-flash`**。如果还是 GPT 的模型名，说明配置没生效——通常是文件路径放错了（放到了项目目录而不是用户主目录），或者 TOML 语法错误。

然后在对话框里输入一句中文试试：

```
帮我看看当前目录下有哪些文件，并说明这个项目是做什么的
```

能正常读写文件、给出回答，就配好了。

### 不用交互界面，直接测 API

想单独确认 Key 和网络是否通，用 curl：

```bash
curl https://api.deepseek.com/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-你的APIKey" \
  -d '{
    "model": "deepseek-chat",
    "messages": [{"role": "user", "content": "一句话打个招呼"}]
  }'
```

返回 JSON 里有 `choices` 字段就是通的。返回 `401` 是 Key 错了，`402` 是余额不足，`404` 是模型名或地址写错了。

## 三个客户端共用配置

配好一次，三处都能用：

- **Codex CLI**：终端里 `codex`
- **ChatGPT 桌面端**：模型选择器会显示你配的模型名，或显示 "Custom"
- **VS Code 扩展**：装上 Codex 扩展直接用

## 会话历史"消失"是正常的

切换 provider 后，发现以前的对话不见了？别慌，没删。

Codex 按登录方式**分组存储**会话历史：官方 ChatGPT 订阅的会话、第三方 API（DeepSeek）的会话分开存，只显示当前配置对应的那一组。选脚本第 9 项恢复原配置，旧会话就回来了。

## 自检清单

- [ ] `codex --version` ≥ 0.164
- [ ] `~/.codex/config.toml` 存在，`base_url` 指向 `https://api.deepseek.com/`
- [ ] `experimental_bearer_token` 填了完整的 `sk-` Key
- [ ] 启动 banner 显示 DeepSeek 模型
- [ ] 能成功让 Codex 读一个文件并回答问题
- [ ] 知道怎么用第 9 项 / 备份目录恢复配置

## 踩坑记录

**报 `unexpected key` 或 TOML 解析错误**：检查是不是把 `[features]` 写在了顶层字段之间。TOML 里一旦出现 `[section]`，后面的裸键值就都属于这个 section 了。

**报 401 Unauthorized**：Key 前后混进了空格或引号。`experimental_bearer_token = "sk-xxx"` 只保留引号内的内容，不要写成 `""sk-xxx""`。

**能连上但一直转圈**：`model_reasoning_effort = "high"` 下模型思考时间较长，属正常。先改成 `"low"` 验证通路，再调回来。

**公司网络连不上 api.deepseek.com**：需要走代理，或者换网络。这不是配置问题。
