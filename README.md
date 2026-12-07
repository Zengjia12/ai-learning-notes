# AI 应用学习笔记

一份关于「用 AI 做项目」的实操笔记站点，记录从配置环境到项目上线的完整流程。

## 内容

| 章节 | 主题 |
| --- | --- |
| 01 | 学习路线图：整体流程与时间分布 |
| 02 | 环境准备：Node.js、Git、VS Code、终端 |
| 03 | 把 DeepSeek 配置到 Codex：一键脚本与手动配置 |
| 04 | 创建你的第一个项目：目录结构、本地预览、`git init` |
| 05 | 用 AI 结对编程：怎么把需求说清楚 |
| 06 | 把作业上传到作业提交站：命名、打包、自检清单 |
| 07 | 把项目部署到 GitHub：建仓、push、GitHub Pages |
| 08 | Git 命令速查与场景手册 |
| 09 | 常见问题与术语表 |

## 技术实现

纯静态站点，零运行时依赖。

- 原生 HTML / CSS / JavaScript，不使用任何框架或构建工具
- 内容存放在 `content/*.md`，由 `build.mjs` 编译成 `assets/js/content.js`
- 支持深色模式、关键词搜索（`/` 或 `Ctrl+K`）、章节目录、阅读进度记录、代码块一键复制
- 响应式布局，适配移动端

## 本地运行

直接双击 `index.html` 即可打开，或起一个本地服务器：

```bash
npx serve .
# 或
python -m http.server 8000
```

## 修改内容

1. 编辑 `content/` 下对应的 `.md` 文件
2. 重新生成数据：

```bash
node build.mjs
```

3. 刷新页面查看效果

`build.mjs` 支持的 Markdown 语法：标题、段落、列表（含任务清单）、表格、代码块、引用、分割线，以及自定义提示框：

```markdown
::: tip 标题
内容
:::
```

可用类型：`tip`、`warn`、`danger`、`info`。

## 目录结构

```text
.
├─ index.html              页面骨架
├─ build.mjs               Markdown → content.js 构建脚本
├─ content/                笔记源文件（Markdown）
├─ assets/
│  ├─ css/style.css        样式
│  └─ js/
│     ├─ content.js        自动生成，勿手动编辑
│     └─ app.js            路由、搜索、主题、目录等交互
└─ .gitignore
```

## 部署

站点已发布在 GitHub Pages：

```text
https://zengjia12.github.io/ai-learning-notes/
```

仓库地址：https://github.com/Zengjia12/ai-learning-notes

更新流程：

```bash
node build.mjs
git add .
git commit -m "docs: 更新笔记内容"
git push
```
