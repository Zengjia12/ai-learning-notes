# 环境准备：四件套装好再动手

做 AI 项目需要的最小环境其实就四样：**Node.js**（跑前端工具链）、**Git**（版本管理与部署）、**VS Code**（写代码）、**一个终端**。Python 只在做数据处理或后端时才需要，第一轮可以先不装。

## 1. Node.js

去 [nodejs.org](https://nodejs.org) 下载 LTS 版本。安装时**务必勾选**「Add to PATH」，Windows 上这一步不勾，后面所有命令都会提示找不到。

装完打开一个**新的**终端窗口（旧窗口不会刷新环境变量），执行：

```bash
node -v
npm -v
```

正常输出类似 `v22.23.4` 和 `10.9.0`。版本号第一位大于等于 18 就行。

::: warn 为什么必须开新窗口
环境变量是进程启动时读取的。你装完 Node 时，已经开着的终端还拿着旧的 PATH，所以会提示 `node: command not found`。关掉重开，或者重启 VS Code。
:::

## 2. Git

去 [git-scm.com](https://git-scm.com) 下载安装，一路默认选项即可。装完验证：

```bash
git --version
```

然后是**最关键的一步**——配置身份。Git 每次提交都会记录作者信息，没配的话提交会失败或者显示成乱码：

```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱@example.com"
```

这里的邮箱最好和你 GitHub 注册邮箱一致，这样 GitHub 才能把提交算到你的账号头上（贡献图才会变绿）。

顺便把换行符问题解决掉，不然 Windows 和 Mac 协作时会整文件显示为修改：

```bash
git config --global core.autocrlf true
```

检查一下配置结果：

```bash
git config --global --list
```

## 3. VS Code

去 [code.visualstudio.com](https://code.visualstudio.com) 下载。装完建议装这几个扩展：

| 扩展 | 作用 |
| --- | --- |
| Chinese (Simplified) | 界面汉化 |
| Codex 或 Copilot | AI 补全与对话 |
| GitLens | 在编辑器里看每行代码是谁改的 |
| Live Server | 右键一键起本地服务器预览页面 |
| Prettier | 保存时自动格式化代码 |

配好「保存时格式化」：设置里搜索 `format on save`，勾上。这一条能避免大量缩进不一致的 diff。

## 4. 终端

Windows 上推荐用 **PowerShell** 或 Git Bash，两个都在装了 Git 之后就有。注意两者语法不一样：

```bash
# PowerShell
Get-ChildItem
$env:USERPROFILE

# Git Bash / macOS / Linux
ls -la
echo $HOME
```

这份笔记里的命令默认用 Git Bash / macOS / Linux 写法，Windows 特有差异我会单独标注。

## 目录规划

建议在磁盘上建一个固定目录放代码，例如：

```
D:\code\
  ├─ homework-01\
  ├─ homework-02\
  └─ playground\       # 随便试试的东西放这里
```

**不要**放在桌面或「下载」文件夹里，也不要放在同步盘（OneDrive / 坚果云）里——同步盘会在 Git 写入时锁文件，导致莫名其妙的 `index.lock` 错误。

## 自检清单

- [ ] `node -v` 输出版本号（≥ 18）
- [ ] `npm -v` 输出版本号
- [ ] `git --version` 输出 2.x
- [ ] `git config --global --list` 能看到 `user.name` 和 `user.email`
- [ ] VS Code 能正常打开文件夹，扩展已装
- [ ] 有一个全英文、无空格的代码目录

::: danger 常见的三个坑
1. `node` 不是内部或外部命令 → 没勾 Add to PATH，重装或手动加环境变量。
2. `git commit` 提示 `Please tell me who you are` → 没配 `user.name` / `user.email`。
3. 终端里中文显示成乱码 → Windows 终端编码问题，执行 `chcp 65001` 切到 UTF-8。
:::
