# 把项目部署到 GitHub

部署分两层意思：**代码托管**（代码能在 GitHub 上看到）和**在线访问**（别人打开一个网址就能用）。GitHub Pages 让这两件事同时免费实现。

分三步走：建仓库 → 推送代码 → 开启 Pages。最后再讲更新流程和常见报错。

## 第 1 步：在 GitHub 上建仓库

登录 GitHub，右上角 `+` → **New repository**。

| 字段 | 填什么 | 说明 |
| --- | --- | --- |
| Repository name | `my-first-project` | 全小写，用连字符分隔，不要中文和空格 |
| Description | 一句话说明 | 可选 |
| Public / Private | **Public** | 私人仓库要付费才能用 Pages |
| Add a README file | **不勾** | 勾了会导致第一次 push 冲突 |
| Add .gitignore | **None** | 本地已经有 `.gitignore` 了 |
| Choose a license | 可选 | MIT 最宽松 |

::: warn 为什么不勾 README
勾了 README，GitHub 会先生成一次提交，你的本地仓库和远程仓库就成了两条**无关的历史**，直接 push 会被拒绝并提示 `fetch first`。新手 90% 的第一次 push 失败都是这个原因。

如果已经勾了，见文末「报错处理」里的解决方案。
:::

建完页面会显示仓库地址：

```
https://github.com/你的用户名/my-first-project.git
```

## 第 2 步：关联并推送

在项目目录里执行。先确认当前分支叫 `main`（GitHub 默认用 `main`，老的 Git 默认 `master`）：

```bash
git branch -M main
```

关联远程仓库：

```bash
git remote add origin https://github.com/你的用户名/my-first-project.git
```

验证一下关联对不对：

```bash
git remote -v
```

应该显示两行 `fetch` 和 `push`，地址是你的仓库。然后推送：

```bash
git push -u origin main
```

`-u` 的作用是记住这次关联，以后直接 `git push` 就行。

### 认证：现在不能用密码了

2021 年 8 月之后，GitHub 关闭了密码认证。push 时会弹窗要凭据，**密码位置要填 Personal Access Token（PAT）**，不是登录密码。

生成 PAT：

1. GitHub 右上角头像 → **Settings**
2. 左侧拉到最底 → **Developer settings**
3. **Personal access tokens** → **Tokens (classic)** → **Generate new token**
4. Note 随便填，Expiration 建议 90 天
5. 勾选权限：至少 `repo`（全选这一项即可）
6. 生成后**复制**，这串 `ghp_` 开头的只显示一次

push 时弹窗：用户名填 GitHub 用户名，密码填这串 token。

想免去每次输入，可以配置凭据缓存：

```bash
# Windows
git config --global credential.helper manager

# macOS
git config --global credential.helper osxkeychain

# Linux（缓存 1 小时）
git config --global credential.helper 'cache --timeout=3600'
```

::: danger Token 也是密码
`ghp_` 开头的 token 权限等同账号。不要写进代码、不要提交、不要发群里。GitHub 检测到泄露会自动吊销。
:::

### 用 SSH 更省事（可选）

不想每次输 token，可以配 SSH 密钥：

```bash
ssh-keygen -t ed25519 -C "你的邮箱"
# 一路回车，passphrase 可以留空
cat ~/.ssh/id_ed25519.pub
```

复制输出的整段公钥，粘到 GitHub → Settings → **SSH and GPG keys** → New SSH key。

测试连接：

```bash
ssh -T git@github.com
```

看到 `Hi 用户名! You've successfully authenticated` 就成功了。然后把远程地址换成 SSH 形式：

```bash
git remote set-url origin git@github.com:你的用户名/my-first-project.git
```

之后 push 不再需要任何验证。

## 第 3 步：开启 GitHub Pages

代码推上去之后，仓库里能看到你的文件，但还不能通过网址访问。要开 Pages：

1. 进入仓库 → **Settings** → 左侧 **Pages**
2. **Source** 选 `Deploy from a branch`
3. **Branch** 选 `main`，目录选 `/ (root)`
4. 点 **Save**

等 1–3 分钟（第一次可能要 5 分钟），页面顶部会出现你的网址：

```
https://你的用户名.github.io/my-first-project/
```

刷新这个地址直到能打开。之后每次 push 到 `main`，Pages 会自动重新构建，一般 1 分钟内生效。

::: tip 首页必须是 index.html
Pages 访问 `/my-first-project/` 时会找 `index.html`。没有这个文件就显示 404，或者在仓库根目录放一个跳转页。
:::

### 如果页面打开了但样式全丢

打开 F12 看 Network，CSS 是 404。原因是引用路径写成了绝对路径：

```html
<!-- 错：会去 用户名.github.io/css/style.css 找 -->
<link rel="stylesheet" href="/css/style.css">

<!-- 对：相对当前页面找 -->
<link rel="stylesheet" href="css/style.css">
```

因为 Pages 的站点在 `/my-first-project/` 这个**子路径**下，`/` 指向的是域名根，不是项目根。全部改成相对路径即可。

## 日常更新流程

改完代码后三行命令：

```bash
git add .
git commit -m "fix: 修正移动端导航遮挡问题"
git push
```

刷新网页，一分钟后看到更新。

看当前状态和历史：

```bash
git status          # 哪些文件改了
git log --oneline   # 提交历史
git diff            # 具体改了什么
```

## 报错处理

### `! [rejected] main -> main (fetch first)`

远程有本地没有的提交（通常是建仓库时勾了 README）。

**方案一（推荐，保留远程内容）：**

```bash
git pull origin main --allow-unrelated-histories
# 解决可能的冲突后
git push origin main
```

**方案二（本地内容为准，远程历史丢掉）：**

```bash
git push -u origin main --force
```

::: danger --force 会覆盖远程
只在明确知道远程没有重要内容时用。团队协作里慎用，会清掉别人的提交。
:::

### `fatal: remote origin already exists`

已经关联过远程仓库了，改地址用：

```bash
git remote set-url origin 新的仓库地址
```

或者先删再加：

```bash
git remote remove origin
git remote add origin 新地址
```

### `Support for password authentication was removed`

密码位置填了登录密码。改成 PAT（见上文第 2 步）。

### `Permission denied (publickey)`

SSH 密钥没配好，或者公钥没加到 GitHub。重新执行 `ssh-keygen` 并把 `.pub` 内容贴到 GitHub。

### Pages 一直 404

按顺序排查：

1. Settings → Pages 里 Branch 选了没有？显示 "Your site is live at..." 了吗？
2. 文件名是 `index.html` 吗（大小写敏感，Linux 服务器上 `Index.html` 不算）？
3. 仓库是 Public 吗？Private 仓库的 Pages 需要付费计划。
4. 等够 5 分钟，去看 Actions 标签页有没有构建失败的红色 ✗。

### 推上去发现提交了不该提交的文件

`.env` 或 `node_modules` 已经进仓库了，光加 `.gitignore` 没用（Git 已经在跟踪它）。要从索引里移除：

```bash
git rm -r --cached node_modules
git rm --cached .env
git commit -m "chore: 移除误提交的文件"
git push
```

如果是**密钥泄露**，光删不够——历史里还留着。要立刻去平台**吊销那个 Key**，然后考虑用 `git filter-repo` 清理历史。简单项目的替代方案是删掉仓库重建。

## 完整命令速查（从零到上线）

```bash
# 1. 本地初始化
cd D:/code/my-first-project
git init
git branch -M main

# 2. 首次提交
git add .
git commit -m "feat: 初始化项目"

# 3. 关联远程（先在 GitHub 建好空仓库）
git remote add origin https://github.com/用户名/仓库名.git

# 4. 推送
git push -u origin main

# 5. 去 GitHub Settings → Pages 开启 main 分支
# 6. 访问 https://用户名.github.io/仓库名/
```

## 自检清单

- [ ] 仓库是 Public
- [ ] 建仓时没勾 README / .gitignore
- [ ] 本地分支是 `main`
- [ ] `git remote -v` 地址正确
- [ ] push 用的是 PAT 或 SSH，不是密码
- [ ] Pages 的 Source 设为 `main` / `/ (root)`
- [ ] 能打开 `https://用户名.github.io/仓库名/` 且样式正常
- [ ] 知道改完代码怎么更新（add / commit / push）

::: tip 这份笔记就是活例子
你现在看的这个网站，就是用上面这套流程部署的：

- 仓库：`https://github.com/Zengjia12/ai-learning-notes`
- 线上：`https://zengjia12.github.io/ai-learning-notes/`

从建仓库到能在浏览器打开，全程不到十分钟。第一次配置 Pages 时构建花了约一分钟，之后每次 push 大约半分钟生效。
:::
