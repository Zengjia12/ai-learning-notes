# 创建你的第一个项目

这里的"项目"不是指多复杂的系统，而是：**一个文件夹 + 一个能打开看效果的页面 + 一个 Git 仓库**。这三样齐了，就能交作业、就能部署。

我这次做的是一个纯静态的笔记站，正好和这份笔记用的技术一样：HTML + CSS + 少量 JS。不需要构建工具，双击就能开，部署也最简单。

## 第 1 步：建文件夹

```bash
mkdir -p D:/code/my-first-project
cd D:/code/my-first-project
```

Windows 用户也可以直接在资源管理器里新建文件夹，然后 VS Code 里「文件 → 打开文件夹」。推荐后者，因为接下来所有操作都能在编辑器内置终端里做（`` Ctrl + ` `` 打开）。

## 第 2 步：规划目录结构

一个干净的静态项目长这样：

```
my-first-project/
├─ index.html          # 首页，必须是这个名字
├─ css/
│  └─ style.css
├─ js/
│  └─ main.js
├─ assets/
│  └─ images/
├─ .gitignore
└─ README.md
```

`index.html` 是约定：服务器和 GitHub Pages 默认会找这个名字作为入口。叫 `home.html` 的话，访问根路径会 404。

## 第 3 步：写最小可运行页面

`index.html`：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>我的第一个项目</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <h1>Hello, World</h1>
  <p>这是我用 AI 辅助写的第一个页面。</p>
  <button id="btn">点我</button>
  <p id="out"></p>
  <script src="js/main.js"></script>
</body>
</html>
```

`css/style.css`：

```css
body {
  font-family: system-ui, -apple-system, "Microsoft YaHei", sans-serif;
  max-width: 720px;
  margin: 80px auto;
  padding: 0 20px;
  line-height: 1.8;
  color: #1f2430;
}
button {
  padding: 8px 20px;
  border: 1px solid #d0d5e0;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
}
```

`js/main.js`：

```javascript
const btn = document.getElementById('btn');
const out = document.getElementById('out');

btn.addEventListener('click', () => {
  out.textContent = '按钮被点击了，时间是 ' + new Date().toLocaleTimeString();
});
```

三个文件分工明确：HTML 管结构，CSS 管样式，JS 管交互。**不要把样式和脚本全塞进 HTML**，作业评分里"代码结构清晰"通常占分。

::: tip 为什么引用路径写成 `css/style.css`
这是相对路径。`./css/style.css`、`css/style.css` 都对，但 `/css/style.css`（前面加斜杠）是绝对路径，部署到 GitHub Pages 的子路径下会失效。这是新手部署后"样式全丢"的头号原因。
:::

## 第 4 步：本地预览

三种方式，从简到规范：

1. **直接双击** `index.html`。能看，但 `fetch` 请求会被浏览器拦截（跨域策略），涉及读取本地 JSON 时不行。
2. **VS Code + Live Server 扩展**：右键 → Open with Live Server，自动刷新。
3. **命令行起服务**：

```bash
npx serve .
# 或
python -m http.server 8000
```

然后浏览器打开 `http://localhost:8000`。

## 第 5 步：初始化 Git 仓库

```bash
git init
```

这会在当前目录生成隐藏的 `.git` 文件夹，项目从此被 Git 管理。但此时**还没有任何提交**，`git status` 会显示一堆红色的未跟踪文件。

先加 `.gitignore`，把不该进仓库的东西排除掉：

```bash
node_modules/
dist/
.DS_Store
Thumbs.db
.env
*.log
```

::: danger 为什么 `.env` 必须忽略
如果哪天你把 API Key 写进了前端 JS 或 `.env` 文件，一提交一推送，等于把密码发到公网。GitHub 上有专门的爬虫 24 小时扫 `sk-` 开头的字符串，几分钟内你的额度就可能被刷光。**前端代码里永远不要放 Key**，所有需要密钥的调用都必须经过自己的后端中转。
:::

然后做第一次提交：

```bash
git add .
git commit -m "feat: 初始化项目，完成基础页面"
```

检查一下：

```bash
git log --oneline
git status
```

看到一条提交记录、工作区干净，就对了。

## 关于提交信息怎么写

`git commit -m "改了一下"` 这种写法，回头看历史完全不知道改了什么。用约定式提交前缀会清楚很多：

| 前缀 | 用于 |
| --- | --- |
| `feat:` | 新增功能 |
| `fix:` | 修 bug |
| `docs:` | 改文档 |
| `style:` | 只改格式不动逻辑 |
| `refactor:` | 重构 |
| `chore:` | 杂项（配置、依赖） |

作业场景下，清晰的提交历史本身也是"过程分"。

## 自检清单

- [ ] 文件夹路径全英文，无空格
- [ ] `index.html` 在根目录，双击能正常显示
- [ ] CSS 和 JS 通过相对路径引入，样式生效
- [ ] `.gitignore` 已创建，包含 `node_modules/` 和 `.env`
- [ ] `git log` 能看到至少一条提交
- [ ] 浏览器控制台（F12）没有红色报错

::: tip 下一步
项目能跑了，接下来用 AI 把功能补全——这是最省时间也最容易踩坑的一步，下一节讲怎么给 AI 下指令。
:::
