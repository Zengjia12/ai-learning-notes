# 常见问题与术语表

这一节收录我这轮学习里真正卡住过的问题，以及几个必须搞懂的术语。

## 关于 API 与计费

### 为什么 Codex 里能聊但一让它改文件就失败？

大概率是**目录信任**问题。Codex 出于安全考虑，不会自动改动未经信任的目录。在它提示时确认信任，或者启动时指定项目目录：`codex`（在项目目录内执行）。

### API Key 泄露了怎么办？

立刻去 [platform.deepseek.com](https://platform.deepseek.com) **删除那个 Key**，重新生成。删除是即时生效的，旧 Key 立刻作废。

然后处理仓库：

```bash
git rm --cached .env
git commit -m "chore: 移除密钥"
git push
```

但历史里还有。如果是个人项目，最快是删仓库重建。如果已经被人刷了额度，联系客服说明情况。

**防患于未然**：前端代码里永远不出现 Key。所有需要 Key 的请求都经过自己的后端转发。

### 余额不足会怎样？

接口返回 `402 Insufficient Balance`。Codex 里表现为请求失败、提示错误。去控制台充值即可。

### 一个 Key 能用几个应用？

技术上不限，但按用量计费（输入 token + 输出 token）。建议按用途分开建 Key（比如一个给 Codex、一个给脚本），出问题时好排查，泄露时也只影响一个。

## 关于 Codex 配置

### 改了 config.toml 没生效？

按这个顺序查：

1. 文件是不是在 `~/.codex/config.toml`（用户主目录），不是项目目录
2. TOML 语法有没有错——顶层字段写到 `[section]` 后面去了
3. 改完是否重启了 Codex 客户端
4. 启动 banner 上显示的模型名是什么

### 想临时切换模型怎么办？

Codex 支持 profile。在 `config.toml` 里加：

```toml
[profiles.pro]
model = "deepseek-v4-pro"
model_provider = "deepseek"
model_reasoning_effort = "high"
```

启动时指定：`codex --profile pro`。

### 怎么恢复成官方配置？

两种方式：跑脚本选第 9 项；或者从 `~/.codex/backup-deepseek/` 里把备份的 `config.toml` 拷回去。

## 关于部署

### GitHub Pages 和普通服务器有什么区别？

Pages 只托管**静态文件**（HTML/CSS/JS/图片）。没有后端、不能跑 Python/Node 服务端代码、不能连数据库。

需要后端怎么办？前端仍放 Pages，后端找其他服务（云函数、Render、Railway 等）。或者干脆用带后端的托管平台整体部署。

### 部署后打开是空白的白屏

按这个顺序排查，基本能定位：

1. F12 → Console 看红色报错。`404` 说明路径错，`SyntaxError` 说明代码语法错
2. F12 → Network 看哪个文件加载失败
3. 检查所有引用路径是不是相对路径（不能以 `/` 开头）
4. 检查文件名大小写（`Style.css` ≠ `style.css`）
5. 本地 `http.server` 起服务再试一次，排除浏览器缓存

### 每次 push 都要等一两分钟才生效？

正常。Pages 有构建队列，免费额度下一般 1–3 分钟。可以在仓库 **Actions** 标签页看构建进度和失败原因。

### 能不能用自己的域名？

可以。Settings → Pages → Custom domain 填域名，然后在域名服务商那里加一条 CNAME 记录指向 `用户名.github.io`。HTTPS 证书 GitHub 会自动签发。个人作业没必要折腾这个。

## 术语表

**API Key**
一串用于证明"你是你"的密钥，形如 `sk-xxxx`。所有 API 调用都要带它，费用记在对应账户上。等同密码。

**Token**
这里有两个含义，容易混：一是 API Key 那串字符；二是模型计费单位，中文一个汉字约 1–2 个 token。看到"上下文 128K"说的是能一次处理的 token 数。

**Responses API**
OpenAI 定义的一种接口协议，支持多轮、工具调用、结构化输出。Codex 用它和模型通信，DeepSeek 原生支持，所以能直接对接。

**Provider（模型提供方）**
在 Codex 配置里指"模型从哪来"。`[model_providers.deepseek]` 就是声明一个叫 deepseek 的提供方，指定它的地址和协议。

**Wire API**
传输协议的具体形态。Codex 只认 `"responses"`，填别的会连不上。

**PAT（Personal Access Token）**
GitHub 的个人访问令牌，`ghp_` 开头。用来代替密码做 git 认证。可以设置权限范围和过期时间。

**SSH Key**
一对公私钥。公钥交给 GitHub，私钥留在本地，push 时自动验证。比 PAT 更方便，一次配置长期有效。

**Remote（远程仓库）**
托管在服务器上的仓库副本，默认叫 `origin`。`git push` 就是往它推。

**Branch（分支）**
同一条时间线上的并行版本。`main` 是主分支，改动可以开新分支做，做完合并。

**Commit（提交）**
一次快照，记录"这一刻所有文件的状态"和一段说明。有哈希值，可以随时回到任意一次提交。

**Staging Area（暂存区）**
`git add` 之后的中间区域。可以先挑部分改动提交，不用一次性全提交。

**GitHub Pages**
GitHub 提供的静态网站托管服务，直接从仓库读文件发布成网页。免费，Public 仓库即可。

**静态站点**
只有 HTML/CSS/JS 和资源文件，不需要服务端渲染。任何静态托管都能放，包括 Pages、Vercel、Netlify。

**相对路径 vs 绝对路径**
`css/style.css` 是相对路径（从当前位置找），`/css/style.css` 是绝对路径（从域名根找）。部署到子路径时，绝对路径会失效。

## 最后：我的三条经验

**配置类问题，先找官方文档。** DeepSeek 的 Codex 接入文档写得很清楚，比任何二手的博客都准。二手教程经常是旧版本的，字段名早就变了。

**报错信息直接复制去搜。** 英文报错原样搜，命中率高得多。中文翻译过的报错反而搜不到。

**每完成一个阶段就提交一次、部署一次。** 不要等全做完再部署。早部署早发现问题——很多本地正常、线上崩的问题，越早暴露越容易定位。
