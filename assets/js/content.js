/* 由 build.mjs 自动生成，请勿直接编辑。源文件在 content/*.md */
window.NOTES_DATA = {
  "generatedAt": "2026-12-07",
  "chapters": [
    {
      "key": "00-roadmap",
      "shortTitle": "学习路线图",
      "title": "学习路线图：从零到把项目挂到网上",
      "excerpt": "这份笔记记录了我学习「用 AI 做项目」的完整路径：先把大模型接进代码编辑器，再动手写一个项目，然后把作业交上去，最后把代码托管到 GitHub 并发布成网页。",
      "minutes": 3,
      "html": "<h1 id=\"学习路线图-从零到把项目挂到网上\">学习路线图：从零到把项目挂到网上</h1>\n<p>这份笔记记录了我学习「用 AI 做项目」的完整路径：先把大模型接进代码编辑器，再动手写一个项目，然后把作业交上去，最后把代码托管到 GitHub 并发布成网页。</p>\n<p>很多人卡住不是因为不会写代码，而是卡在<strong>环境</strong>和<strong>流程</strong>上——API Key 填错一个字段、Git 少配一个邮箱、作业压缩包命名不规范，就会被卡住半天。所以这份笔记的重点是「可复现的步骤 + 遇到问题怎么查」。</p>\n<div class=\"callout callout--tip\">\n  <div class=\"callout__title\">怎么用这份笔记</div>\n  <div class=\"callout__body\"><p>按顺序读一遍，然后在自己的电脑上照着做一遍。每一节末尾都有「自检清单」，全部勾上再进入下一节，比一路猛冲然后回头 debug 效率高得多。</p></div>\n</div>\n<h2 id=\"整体流程\">整体流程</h2>\n<div class=\"table-wrap\"><table><thead><tr><th>阶段</th><th>要做的事</th><th>产出</th><th>对应章节</th></tr></thead><tbody><tr><td>1</td><td>装好 Node、Git、VS Code，验证命令能跑</td><td>可用的开发环境</td><td>环境准备</td></tr><tr><td>2</td><td>把 DeepSeek 配进 Codex，用 API Key 跑通一次对话</td><td>能在终端里用 AI 改代码</td><td>DeepSeek × Codex</td></tr><tr><td>3</td><td>从空文件夹建起一个能运行的项目</td><td>一个本地能打开的页面</td><td>创建项目</td></tr><tr><td>4</td><td>用 AI 辅助写代码、改 bug</td><td>完成的项目</td><td>AI 结对编程</td></tr><tr><td>5</td><td>打包、命名、上传到作业提交站</td><td>提交成功的回执</td><td>作业提交</td></tr><tr><td>6</td><td>建 GitHub 仓库、push 代码、开 Pages</td><td>一个公网可访问的链接</td><td>部署到 GitHub</td></tr></tbody></table></div>\n<h2 id=\"我这轮学习的时间分布\">我这轮学习的时间分布</h2>\n<p>真实情况是：写代码大概只占三成，剩下七成都在解决环境和流程问题。</p>\n<ul><li>配置 Codex + DeepSeek：约 40 分钟（其中一半时间浪费在没看懂 <code>config.toml</code> 的字段含义）</li><li>建项目 + 写页面：约 3 小时（AI 帮了大忙，但需求描述不清楚会反复返工）</li><li>作业提交：20 分钟（第一次因为压缩包里混了 <code>node_modules</code>，被要求重交）</li><li>部署 GitHub Pages：30 分钟（第一次 push 报 <code>rejected</code>，因为建仓时勾了 README）</li></ul>\n<h2 id=\"开始前的三个心理准备\">开始前的三个心理准备</h2>\n<p><strong>第一，报错是常态，不是你的问题。</strong> 会读报错信息比会写代码更重要。看到红色文字先找关键词：<code>not found</code>、<code>permission denied</code>、<code>rejected</code>，这三个词覆盖了新手 80% 的问题。</p>\n<p><strong>第二，命令要一行一行执行。</strong> 不要一次性把十行命令粘进终端，中间某一行失败了，后面会连锁报错，你根本不知道错在哪。</p>\n<p><strong>第三，所有配置都要能回滚。</strong> 改 <code>config.toml</code> 之前先备份，建仓库之前想好名字。养成这个习惯，试错成本就接近零。</p>\n<h2 id=\"自检清单\">自检清单</h2>\n<ul><li class=\"check-item\"><span class=\"box\"></span><span>终端能执行 <code>node -v</code> 并输出版本号</span></li><li class=\"check-item\"><span class=\"box\"></span><span>终端能执行 <code>git --version</code> 并输出版本号</span></li><li class=\"check-item\"><span class=\"box\"></span><span>有一个可用的 DeepSeek API Key（<code>sk-</code> 开头）</span></li><li class=\"check-item\"><span class=\"box\"></span><span>有一个 GitHub 账号，记得住用户名和注册邮箱</span></li><li class=\"check-item\"><span class=\"box\"></span><span>电脑上有一块专门放代码的目录，路径里<strong>不含中文和空格</strong></span></li></ul>\n<div class=\"callout callout--warn\">\n  <div class=\"callout__title\">路径里不要有中文</div>\n  <div class=\"callout__body\"><p><code>D:\\我的项目\\作业一</code> 这种路径在 Windows 上看起来正常，但很多命令行工具、Node 包、Git 钩子处理中文路径会出错。统一用 <code>D:\\code\\homework-01</code> 这种全英文路径，能省掉大量莫名其妙的问题。</p></div>\n</div>",
      "headings": [
        {
          "id": "整体流程",
          "text": "整体流程",
          "level": 2
        },
        {
          "id": "我这轮学习的时间分布",
          "text": "我这轮学习的时间分布",
          "level": 2
        },
        {
          "id": "开始前的三个心理准备",
          "text": "开始前的三个心理准备",
          "level": 2
        },
        {
          "id": "自检清单",
          "text": "自检清单",
          "level": 2
        }
      ]
    },
    {
      "key": "01-env",
      "shortTitle": "环境准备",
      "title": "环境准备：四件套装好再动手",
      "excerpt": "做 AI 项目需要的最小环境其实就四样：Node.js（跑前端工具链）、Git（版本管理与部署）、VS Code（写代码）、一个终端。Python 只在做数据处理或后端时才需要，第",
      "minutes": 5,
      "html": "<h1 id=\"环境准备-四件套装好再动手\">环境准备：四件套装好再动手</h1>\n<p>做 AI 项目需要的最小环境其实就四样：<strong>Node.js</strong>（跑前端工具链）、<strong>Git</strong>（版本管理与部署）、<strong>VS Code</strong>（写代码）、<strong>一个终端</strong>。Python 只在做数据处理或后端时才需要，第一轮可以先不装。</p>\n<h2 id=\"1-node-js\">1. Node.js</h2>\n<p>去 <a href=\"https://nodejs.org\" target=\"_blank\" rel=\"noopener noreferrer\">nodejs.org</a> 下载 LTS 版本。安装时<strong>务必勾选</strong>「Add to PATH」，Windows 上这一步不勾，后面所有命令都会提示找不到。</p>\n<p>装完打开一个<strong>新的</strong>终端窗口（旧窗口不会刷新环境变量），执行：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">node -v\nnpm -v</code></pre>\n</div>\n<p>正常输出类似 <code>v22.23.4</code> 和 <code>10.9.0</code>。版本号第一位大于等于 18 就行。</p>\n<div class=\"callout callout--warn\">\n  <div class=\"callout__title\">为什么必须开新窗口</div>\n  <div class=\"callout__body\"><p>环境变量是进程启动时读取的。你装完 Node 时，已经开着的终端还拿着旧的 PATH，所以会提示 <code>node: command not found</code>。关掉重开，或者重启 VS Code。</p></div>\n</div>\n<h2 id=\"2-git\">2. Git</h2>\n<p>去 <a href=\"https://git-scm.com\" target=\"_blank\" rel=\"noopener noreferrer\">git-scm.com</a> 下载安装，一路默认选项即可。装完验证：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git --version</code></pre>\n</div>\n<p>然后是<strong>最关键的一步</strong>——配置身份。Git 每次提交都会记录作者信息，没配的话提交会失败或者显示成乱码：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git config --global user.name &quot;你的名字&quot;\ngit config --global user.email &quot;你的邮箱@example.com&quot;</code></pre>\n</div>\n<p>这里的邮箱最好和你 GitHub 注册邮箱一致，这样 GitHub 才能把提交算到你的账号头上（贡献图才会变绿）。</p>\n<p>顺便把换行符问题解决掉，不然 Windows 和 Mac 协作时会整文件显示为修改：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git config --global core.autocrlf true</code></pre>\n</div>\n<p>检查一下配置结果：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git config --global --list</code></pre>\n</div>\n<h2 id=\"3-vs-code\">3. VS Code</h2>\n<p>去 <a href=\"https://code.visualstudio.com\" target=\"_blank\" rel=\"noopener noreferrer\">code.visualstudio.com</a> 下载。装完建议装这几个扩展：</p>\n<div class=\"table-wrap\"><table><thead><tr><th>扩展</th><th>作用</th></tr></thead><tbody><tr><td>Chinese (Simplified)</td><td>界面汉化</td></tr><tr><td>Codex 或 Copilot</td><td>AI 补全与对话</td></tr><tr><td>GitLens</td><td>在编辑器里看每行代码是谁改的</td></tr><tr><td>Live Server</td><td>右键一键起本地服务器预览页面</td></tr><tr><td>Prettier</td><td>保存时自动格式化代码</td></tr></tbody></table></div>\n<p>配好「保存时格式化」：设置里搜索 <code>format on save</code>，勾上。这一条能避免大量缩进不一致的 diff。</p>\n<h2 id=\"4-终端\">4. 终端</h2>\n<p>Windows 上推荐用 <strong>PowerShell</strong> 或 Git Bash，两个都在装了 Git 之后就有。注意两者语法不一样：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\"># PowerShell\nGet-ChildItem\n$env:USERPROFILE\n\n# Git Bash / macOS / Linux\nls -la\necho $HOME</code></pre>\n</div>\n<p>这份笔记里的命令默认用 Git Bash / macOS / Linux 写法，Windows 特有差异我会单独标注。</p>\n<h2 id=\"目录规划\">目录规划</h2>\n<p>建议在磁盘上建一个固定目录放代码，例如：</p>\n<div class=\"code-block\" data-lang=\"\">\n  \n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-plain\">D:\\code\\\n  ├─ homework-01\\\n  ├─ homework-02\\\n  └─ playground\\       # 随便试试的东西放这里</code></pre>\n</div>\n<p><strong>不要</strong>放在桌面或「下载」文件夹里，也不要放在同步盘（OneDrive / 坚果云）里——同步盘会在 Git 写入时锁文件，导致莫名其妙的 <code>index.lock</code> 错误。</p>\n<h2 id=\"自检清单\">自检清单</h2>\n<ul><li class=\"check-item\"><span class=\"box\"></span><span><code>node -v</code> 输出版本号（≥ 18）</span></li><li class=\"check-item\"><span class=\"box\"></span><span><code>npm -v</code> 输出版本号</span></li><li class=\"check-item\"><span class=\"box\"></span><span><code>git --version</code> 输出 2.x</span></li><li class=\"check-item\"><span class=\"box\"></span><span><code>git config --global --list</code> 能看到 <code>user.name</code> 和 <code>user.email</code></span></li><li class=\"check-item\"><span class=\"box\"></span><span>VS Code 能正常打开文件夹，扩展已装</span></li><li class=\"check-item\"><span class=\"box\"></span><span>有一个全英文、无空格的代码目录</span></li></ul>\n<div class=\"callout callout--danger\">\n  <div class=\"callout__title\">常见的三个坑</div>\n  <div class=\"callout__body\"><ol><li><code>node</code> 不是内部或外部命令 → 没勾 Add to PATH，重装或手动加环境变量。</li><li><code>git commit</code> 提示 <code>Please tell me who you are</code> → 没配 <code>user.name</code> / <code>user.email</code>。</li><li>终端里中文显示成乱码 → Windows 终端编码问题，执行 <code>chcp 65001</code> 切到 UTF-8。</li></ol></div>\n</div>",
      "headings": [
        {
          "id": "1-node-js",
          "text": "1. Node.js",
          "level": 2
        },
        {
          "id": "2-git",
          "text": "2. Git",
          "level": 2
        },
        {
          "id": "3-vs-code",
          "text": "3. VS Code",
          "level": 2
        },
        {
          "id": "4-终端",
          "text": "4. 终端",
          "level": 2
        },
        {
          "id": "目录规划",
          "text": "目录规划",
          "level": 2
        },
        {
          "id": "自检清单",
          "text": "自检清单",
          "level": 2
        }
      ]
    },
    {
      "key": "02-deepseek-codex",
      "shortTitle": "DeepSeek × Codex",
      "title": "把 DeepSeek 配置到 Codex 里",
      "excerpt": "Codex 是 OpenAI 的编程助手，CLI、桌面端、VS Code 扩展三个客户端共用同一份配置文件 ~/.codex/config.toml。Codex 通过 Respon",
      "minutes": 12,
      "html": "<h1 id=\"把-deepseek-配置到-codex-里\">把 DeepSeek 配置到 Codex 里</h1>\n<p>Codex 是 OpenAI 的编程助手，CLI、桌面端、VS Code 扩展三个客户端<strong>共用同一份配置文件</strong> <code>~/.codex/config.toml</code>。Codex 通过 Responses API 和模型通信，而 DeepSeek 原生支持这个协议，所以可以直接把 Codex 的模型提供方指向 DeepSeek，用 <code>sk-</code> 开头的 API Key 计费。</p>\n<p>配好之后，你相当于用 DeepSeek 的价格，享受 Codex 这个 agent 的工具调用能力——能读写文件、跑命令、改代码。</p>\n<h2 id=\"第-0-步-拿到-api-key\">第 0 步：拿到 API Key</h2>\n<ol><li>打开 <a href=\"https://platform.deepseek.com\" target=\"_blank\" rel=\"noopener noreferrer\">platform.deepseek.com</a>，注册 / 登录</li><li>进入「API Keys」页面，点「创建 API Key」</li><li>复制那串 <code>sk-</code> 开头的字符串</li></ol>\n<div class=\"callout callout--danger\">\n  <div class=\"callout__title\">Key 只显示一次</div>\n  <div class=\"callout__body\"><p>弹窗关掉就再也看不到了，只能重新生成。先粘到记事本里存好，再关弹窗。 另外：这个 Key 等同于你的账户密码，<strong>绝对不要</strong>提交到 GitHub。后面会讲 <code>.gitignore</code>。</p></div>\n</div>\n<p>账户里需要有余额才能调用，充值入口在同一控制台。</p>\n<h2 id=\"第-1-步-确认-codex-已安装\">第 1 步：确认 Codex 已安装</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">npm install -g @openai/codex\ncodex --version</code></pre>\n</div>\n<p>要求 0.164 或更高版本（新版本才支持独立的 web search 能力）。</p>\n<p>然后<strong>至少启动一次</strong> <code>codex</code>，让它生成 <code>~/.codex</code> 目录。Windows 上这个目录其实是：</p>\n<div class=\"code-block\" data-lang=\"\">\n  \n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-plain\">C:\\Users\\你的用户名\\.codex\\</code></pre>\n</div>\n<p>配完之后这里会有 <code>config.toml</code>、<code>models.json</code>、<code>auth.json</code> 等文件。</p>\n<h2 id=\"方案-a-一键脚本-推荐新手\">方案 A：一键脚本（推荐新手）</h2>\n<p>官方提供的配置脚本会自动备份旧配置、写入模型目录、改好 <code>config.toml</code>。</p>\n<p><strong>Windows（PowerShell）：</strong></p>\n<div class=\"code-block\" data-lang=\"powershell\">\n  <span class=\"code-lang\">powershell</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-powershell\">irm https://cdn.deepseek.com/api-docs/codex-deepseek-setup-en.ps1 | iex</code></pre>\n</div>\n<p><strong>macOS / Linux：</strong></p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">bash &lt;(curl -fsSL https://cdn.deepseek.com/api-docs/codex-deepseek-setup-en.sh)</code></pre>\n</div>\n<p>启动后是一个菜单：</p>\n<div class=\"table-wrap\"><table><thead><tr><th>选项</th><th>含义</th></tr></thead><tbody><tr><td>1</td><td>配置 <code>deepseek-flash</code>（更快、支持图片输入）</td></tr><tr><td>2</td><td>配置 <code>deepseek-v4-pro</code>（推理更深，适合复杂重构）</td></tr><tr><td>9</td><td>恢复默认 Codex 配置，移除 DeepSeek 设置</td></tr></tbody></table></div>\n<p>第一次运行会让你输入 API Key。脚本做的事：</p>\n<ol><li>把已有的 <code>config.toml</code> 备份到 <code>~/.codex/backup-deepseek/</code></li><li>写入 <code>~/.codex/models.json</code>，声明 DeepSeek 模型的上下文长度、支持的推理档位、工具调用格式</li><li>更新 <code>config.toml</code>，加入 provider、web search、桌面端推理档位等设置</li><li>做完整性检查，通过后才替换当前配置</li></ol>\n<div class=\"callout callout--tip\">\n  <div class=\"callout__title\">脚本是&quot;非破坏性&quot;的</div>\n  <div class=\"callout__body\"><p>它保留你原有的 MCP 服务器配置和项目信任列表。就算配坏了，选 9 就能恢复，或者直接从备份目录把 <code>config.toml</code> 拷回来。所以放心跑。</p></div>\n</div>\n<h2 id=\"方案-b-手动编辑配置\">方案 B：手动编辑配置</h2>\n<p>想搞清楚每个字段在干什么，就手动配。需要写两个文件。</p>\n<h3 id=\"文件一-codex-models-json\">文件一：<code>~/.codex/models.json</code></h3>\n<p>这个文件告诉 Codex「DeepSeek 这个模型长什么样」。核心是 <code>input_modalities</code> 里包含 <code>image</code>，Codex 才知道这个模型能看图。完整内容较长，从官方文档页面复制最稳妥，关键结构是：</p>\n<div class=\"code-block\" data-lang=\"json\">\n  <span class=\"code-lang\">json</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-json\">{\n  &quot;models&quot;: [\n    {\n      &quot;id&quot;: &quot;deepseek-flash&quot;,\n      &quot;display_name&quot;: &quot;DeepSeek Flash&quot;,\n      &quot;context_window&quot;: 128000,\n      &quot;input_modalities&quot;: [&quot;text&quot;, &quot;image&quot;],\n      &quot;supported_reasoning_efforts&quot;: [&quot;low&quot;, &quot;medium&quot;, &quot;high&quot;]\n    }\n  ]\n}</code></pre>\n</div>\n<h3 id=\"文件二-codex-config-toml\">文件二：<code>~/.codex/config.toml</code></h3>\n<div class=\"code-block\" data-lang=\"toml\">\n  <span class=\"code-lang\">toml</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-toml\">model = &quot;deepseek-flash&quot;\nmodel_provider = &quot;deepseek&quot;\npreferred_auth_method = &quot;apikey&quot;\nforced_login_method = &quot;api&quot;\nmodel_reasoning_effort = &quot;high&quot;\nshow_raw_agent_reasoning = true\nsuppress_unstable_features_warning = true\nmodel_catalog_json = &quot;~/.codex/models.json&quot;\n\n[features]\nstandalone_web_search = true\n\n[model_providers.deepseek]\nname = &quot;deepseek&quot;\nbase_url = &quot;https://api.deepseek.com/&quot;\nwire_api = &quot;responses&quot;\nexperimental_bearer_token = &quot;sk-你的APIKey&quot;\nsupports_standalone_web_search = true\n\n[desktop]\nenabled-reasoning-efforts = [&quot;low&quot;, &quot;medium&quot;, &quot;high&quot;, &quot;xhigh&quot;, &quot;ultra&quot;, &quot;max&quot;]</code></pre>\n</div>\n<p>字段逐个解释一遍，出问题时才好定位：</p>\n<div class=\"table-wrap\"><table><thead><tr><th>字段</th><th>作用</th></tr></thead><tbody><tr><td><code>model</code></td><td>默认模型，必须是 <code>models.json</code> 里声明过的 id</td></tr><tr><td><code>model_provider</code></td><td>对应下面 <code>[model_providers.xxx]</code> 的 id</td></tr><tr><td><code>preferred_auth_method</code> / <code>forced_login_method</code></td><td>用 API Key 认证，跳过 ChatGPT 账号登录</td></tr><tr><td><code>model_reasoning_effort</code></td><td>推理档位，越高越聪明但越慢越贵</td></tr><tr><td><code>show_raw_agent_reasoning</code></td><td>显示原始思考过程，CLI 里按 <code>Ctrl + T</code> 查看</td></tr><tr><td><code>suppress_unstable_features_warning</code></td><td>关掉&quot;启用了不稳定功能&quot;的黄色警告</td></tr><tr><td><code>model_catalog_json</code></td><td>模型元数据文件路径</td></tr><tr><td><code>base_url</code></td><td>DeepSeek API 地址，注意结尾的斜杠</td></tr><tr><td><code>wire_api</code></td><td>通信协议，必须是 <code>&quot;responses&quot;</code></td></tr><tr><td><code>experimental_bearer_token</code></td><td>你的 API Key</td></tr></tbody></table></div>\n<div class=\"callout callout--danger\">\n  <div class=\"callout__title\">两个高频错误</div>\n  <div class=\"callout__body\"><p><strong>1. <code>suppress_unstable_features_warning</code> 位置错了。</strong> 它必须写在<strong>顶层</strong>，也就是第一个 <code>[section]</code> 之前。写在 <code>[features]</code> 下面会被当成 features 的子项，直接导致启动报错。</p>\n<p><strong>2. <code>base_url</code> 结尾少斜杠。</strong> 写 <code>https://api.deepseek.com</code> 有时候能跑，但标准写法是带 <code>/</code>。如果报 404，先检查这里。</p>\n<p>另外：如果你原来配置里有顶层的 <code>web_search</code> 设置，要删掉，否则和脚本写入的 <code>[features]</code> 配置冲突。</p></div>\n</div>\n<h2 id=\"第-2-步-验证\">第 2 步：验证</h2>\n<p>进任意项目目录，启动：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">cd /path/to/your-project\ncodex</code></pre>\n</div>\n<p><strong>看启动 banner 显示的是不是 <code>deepseek-flash</code></strong>。如果还是 GPT 的模型名，说明配置没生效——通常是文件路径放错了（放到了项目目录而不是用户主目录），或者 TOML 语法错误。</p>\n<p>然后在对话框里输入一句中文试试：</p>\n<div class=\"code-block\" data-lang=\"\">\n  \n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-plain\">帮我看看当前目录下有哪些文件，并说明这个项目是做什么的</code></pre>\n</div>\n<p>能正常读写文件、给出回答，就配好了。</p>\n<h3 id=\"不用交互界面-直接测-api\">不用交互界面，直接测 API</h3>\n<p>想单独确认 Key 和网络是否通，用 curl：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">curl https://api.deepseek.com/chat/completions \\\n  -H &quot;Content-Type: application/json&quot; \\\n  -H &quot;Authorization: Bearer sk-你的APIKey&quot; \\\n  -d '{\n    &quot;model&quot;: &quot;deepseek-chat&quot;,\n    &quot;messages&quot;: [{&quot;role&quot;: &quot;user&quot;, &quot;content&quot;: &quot;一句话打个招呼&quot;}]\n  }'</code></pre>\n</div>\n<p>返回 JSON 里有 <code>choices</code> 字段就是通的。返回 <code>401</code> 是 Key 错了，<code>402</code> 是余额不足，<code>404</code> 是模型名或地址写错了。</p>\n<h2 id=\"三个客户端共用配置\">三个客户端共用配置</h2>\n<p>配好一次，三处都能用：</p>\n<ul><li><strong>Codex CLI</strong>：终端里 <code>codex</code></li><li><strong>ChatGPT 桌面端</strong>：模型选择器会显示你配的模型名，或显示 &quot;Custom&quot;</li><li><strong>VS Code 扩展</strong>：装上 Codex 扩展直接用</li></ul>\n<h2 id=\"会话历史-消失-是正常的\">会话历史&quot;消失&quot;是正常的</h2>\n<p>切换 provider 后，发现以前的对话不见了？别慌，没删。</p>\n<p>Codex 按登录方式<strong>分组存储</strong>会话历史：官方 ChatGPT 订阅的会话、第三方 API（DeepSeek）的会话分开存，只显示当前配置对应的那一组。选脚本第 9 项恢复原配置，旧会话就回来了。</p>\n<h2 id=\"自检清单\">自检清单</h2>\n<ul><li class=\"check-item\"><span class=\"box\"></span><span><code>codex --version</code> ≥ 0.164</span></li><li class=\"check-item\"><span class=\"box\"></span><span><code>~/.codex/config.toml</code> 存在，<code>base_url</code> 指向 <code>https://api.deepseek.com/</code></span></li><li class=\"check-item\"><span class=\"box\"></span><span><code>experimental_bearer_token</code> 填了完整的 <code>sk-</code> Key</span></li><li class=\"check-item\"><span class=\"box\"></span><span>启动 banner 显示 DeepSeek 模型</span></li><li class=\"check-item\"><span class=\"box\"></span><span>能成功让 Codex 读一个文件并回答问题</span></li><li class=\"check-item\"><span class=\"box\"></span><span>知道怎么用第 9 项 / 备份目录恢复配置</span></li></ul>\n<h2 id=\"踩坑记录\">踩坑记录</h2>\n<p><strong>报 <code>unexpected key</code> 或 TOML 解析错误</strong>：检查是不是把 <code>[features]</code> 写在了顶层字段之间。TOML 里一旦出现 <code>[section]</code>，后面的裸键值就都属于这个 section 了。</p>\n<p><strong>报 401 Unauthorized</strong>：Key 前后混进了空格或引号。<code>experimental_bearer_token = &quot;sk-xxx&quot;</code> 只保留引号内的内容，不要写成 <code>&quot;&quot;sk-xxx&quot;&quot;</code>。</p>\n<p><strong>能连上但一直转圈</strong>：<code>model_reasoning_effort = &quot;high&quot;</code> 下模型思考时间较长，属正常。先改成 <code>&quot;low&quot;</code> 验证通路，再调回来。</p>\n<p><strong>公司网络连不上 api.deepseek.com</strong>：需要走代理，或者换网络。这不是配置问题。</p>",
      "headings": [
        {
          "id": "第-0-步-拿到-api-key",
          "text": "第 0 步：拿到 API Key",
          "level": 2
        },
        {
          "id": "第-1-步-确认-codex-已安装",
          "text": "第 1 步：确认 Codex 已安装",
          "level": 2
        },
        {
          "id": "方案-a-一键脚本-推荐新手",
          "text": "方案 A：一键脚本（推荐新手）",
          "level": 2
        },
        {
          "id": "方案-b-手动编辑配置",
          "text": "方案 B：手动编辑配置",
          "level": 2
        },
        {
          "id": "第-2-步-验证",
          "text": "第 2 步：验证",
          "level": 2
        },
        {
          "id": "三个客户端共用配置",
          "text": "三个客户端共用配置",
          "level": 2
        },
        {
          "id": "会话历史-消失-是正常的",
          "text": "会话历史\"消失\"是正常的",
          "level": 2
        },
        {
          "id": "自检清单",
          "text": "自检清单",
          "level": 2
        },
        {
          "id": "踩坑记录",
          "text": "踩坑记录",
          "level": 2
        }
      ]
    },
    {
      "key": "03-create-project",
      "shortTitle": "创建项目",
      "title": "创建你的第一个项目",
      "excerpt": "这里的\"项目\"不是指多复杂的系统，而是：一个文件夹 + 一个能打开看效果的页面 + 一个 Git 仓库。这三样齐了，就能交作业、就能部署。",
      "minutes": 7,
      "html": "<h1 id=\"创建你的第一个项目\">创建你的第一个项目</h1>\n<p>这里的&quot;项目&quot;不是指多复杂的系统，而是：<strong>一个文件夹 + 一个能打开看效果的页面 + 一个 Git 仓库</strong>。这三样齐了，就能交作业、就能部署。</p>\n<p>我这次做的是一个纯静态的笔记站，正好和这份笔记用的技术一样：HTML + CSS + 少量 JS。不需要构建工具，双击就能开，部署也最简单。</p>\n<h2 id=\"第-1-步-建文件夹\">第 1 步：建文件夹</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">mkdir -p D:/code/my-first-project\ncd D:/code/my-first-project</code></pre>\n</div>\n<p>Windows 用户也可以直接在资源管理器里新建文件夹，然后 VS Code 里「文件 → 打开文件夹」。推荐后者，因为接下来所有操作都能在编辑器内置终端里做（`<code> Ctrl + </code> `` 打开）。</p>\n<h2 id=\"第-2-步-规划目录结构\">第 2 步：规划目录结构</h2>\n<p>一个干净的静态项目长这样：</p>\n<div class=\"code-block\" data-lang=\"\">\n  \n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-plain\">my-first-project/\n├─ index.html          # 首页，必须是这个名字\n├─ css/\n│  └─ style.css\n├─ js/\n│  └─ main.js\n├─ assets/\n│  └─ images/\n├─ .gitignore\n└─ README.md</code></pre>\n</div>\n<p><code>index.html</code> 是约定：服务器和 GitHub Pages 默认会找这个名字作为入口。叫 <code>home.html</code> 的话，访问根路径会 404。</p>\n<h2 id=\"第-3-步-写最小可运行页面\">第 3 步：写最小可运行页面</h2>\n<p><code>index.html</code>：</p>\n<div class=\"code-block\" data-lang=\"html\">\n  <span class=\"code-lang\">html</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-html\">&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;zh-CN&quot;&gt;\n&lt;head&gt;\n  &lt;meta charset=&quot;UTF-8&quot;&gt;\n  &lt;meta name=&quot;viewport&quot; content=&quot;width=device-width, initial-scale=1.0&quot;&gt;\n  &lt;title&gt;我的第一个项目&lt;/title&gt;\n  &lt;link rel=&quot;stylesheet&quot; href=&quot;css/style.css&quot;&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;h1&gt;Hello, World&lt;/h1&gt;\n  &lt;p&gt;这是我用 AI 辅助写的第一个页面。&lt;/p&gt;\n  &lt;button id=&quot;btn&quot;&gt;点我&lt;/button&gt;\n  &lt;p id=&quot;out&quot;&gt;&lt;/p&gt;\n  &lt;script src=&quot;js/main.js&quot;&gt;&lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>\n</div>\n<p><code>css/style.css</code>：</p>\n<div class=\"code-block\" data-lang=\"css\">\n  <span class=\"code-lang\">css</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-css\">body {\n  font-family: system-ui, -apple-system, &quot;Microsoft YaHei&quot;, sans-serif;\n  max-width: 720px;\n  margin: 80px auto;\n  padding: 0 20px;\n  line-height: 1.8;\n  color: #1f2430;\n}\nbutton {\n  padding: 8px 20px;\n  border: 1px solid #d0d5e0;\n  border-radius: 8px;\n  background: #fff;\n  cursor: pointer;\n}</code></pre>\n</div>\n<p><code>js/main.js</code>：</p>\n<div class=\"code-block\" data-lang=\"javascript\">\n  <span class=\"code-lang\">javascript</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-javascript\">const btn = document.getElementById('btn');\nconst out = document.getElementById('out');\n\nbtn.addEventListener('click', () =&gt; {\n  out.textContent = '按钮被点击了，时间是 ' + new Date().toLocaleTimeString();\n});</code></pre>\n</div>\n<p>三个文件分工明确：HTML 管结构，CSS 管样式，JS 管交互。<strong>不要把样式和脚本全塞进 HTML</strong>，作业评分里&quot;代码结构清晰&quot;通常占分。</p>\n<div class=\"callout callout--tip\">\n  <div class=\"callout__title\">为什么引用路径写成 <code>css/style.css</code></div>\n  <div class=\"callout__body\"><p>这是相对路径。<code>./css/style.css</code>、<code>css/style.css</code> 都对，但 <code>/css/style.css</code>（前面加斜杠）是绝对路径，部署到 GitHub Pages 的子路径下会失效。这是新手部署后&quot;样式全丢&quot;的头号原因。</p></div>\n</div>\n<h2 id=\"第-4-步-本地预览\">第 4 步：本地预览</h2>\n<p>三种方式，从简到规范：</p>\n<ol><li><strong>直接双击</strong> <code>index.html</code>。能看，但 <code>fetch</code> 请求会被浏览器拦截（跨域策略），涉及读取本地 JSON 时不行。</li><li><strong>VS Code + Live Server 扩展</strong>：右键 → Open with Live Server，自动刷新。</li><li><strong>命令行起服务</strong>：</li></ol>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">npx serve .\n# 或\npython -m http.server 8000</code></pre>\n</div>\n<p>然后浏览器打开 <code>http://localhost:8000</code>。</p>\n<h2 id=\"第-5-步-初始化-git-仓库\">第 5 步：初始化 Git 仓库</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git init</code></pre>\n</div>\n<p>这会在当前目录生成隐藏的 <code>.git</code> 文件夹，项目从此被 Git 管理。但此时<strong>还没有任何提交</strong>，<code>git status</code> 会显示一堆红色的未跟踪文件。</p>\n<p>先加 <code>.gitignore</code>，把不该进仓库的东西排除掉：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">node_modules/\ndist/\n.DS_Store\nThumbs.db\n.env\n*.log</code></pre>\n</div>\n<div class=\"callout callout--danger\">\n  <div class=\"callout__title\">为什么 <code>.env</code> 必须忽略</div>\n  <div class=\"callout__body\"><p>如果哪天你把 API Key 写进了前端 JS 或 <code>.env</code> 文件，一提交一推送，等于把密码发到公网。GitHub 上有专门的爬虫 24 小时扫 <code>sk-</code> 开头的字符串，几分钟内你的额度就可能被刷光。<strong>前端代码里永远不要放 Key</strong>，所有需要密钥的调用都必须经过自己的后端中转。</p></div>\n</div>\n<p>然后做第一次提交：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git add .\ngit commit -m &quot;feat: 初始化项目，完成基础页面&quot;</code></pre>\n</div>\n<p>检查一下：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git log --oneline\ngit status</code></pre>\n</div>\n<p>看到一条提交记录、工作区干净，就对了。</p>\n<h2 id=\"关于提交信息怎么写\">关于提交信息怎么写</h2>\n<p><code>git commit -m &quot;改了一下&quot;</code> 这种写法，回头看历史完全不知道改了什么。用约定式提交前缀会清楚很多：</p>\n<div class=\"table-wrap\"><table><thead><tr><th>前缀</th><th>用于</th></tr></thead><tbody><tr><td><code>feat:</code></td><td>新增功能</td></tr><tr><td><code>fix:</code></td><td>修 bug</td></tr><tr><td><code>docs:</code></td><td>改文档</td></tr><tr><td><code>style:</code></td><td>只改格式不动逻辑</td></tr><tr><td><code>refactor:</code></td><td>重构</td></tr><tr><td><code>chore:</code></td><td>杂项（配置、依赖）</td></tr></tbody></table></div>\n<p>作业场景下，清晰的提交历史本身也是&quot;过程分&quot;。</p>\n<h2 id=\"自检清单\">自检清单</h2>\n<ul><li class=\"check-item\"><span class=\"box\"></span><span>文件夹路径全英文，无空格</span></li><li class=\"check-item\"><span class=\"box\"></span><span><code>index.html</code> 在根目录，双击能正常显示</span></li><li class=\"check-item\"><span class=\"box\"></span><span>CSS 和 JS 通过相对路径引入，样式生效</span></li><li class=\"check-item\"><span class=\"box\"></span><span><code>.gitignore</code> 已创建，包含 <code>node_modules/</code> 和 <code>.env</code></span></li><li class=\"check-item\"><span class=\"box\"></span><span><code>git log</code> 能看到至少一条提交</span></li><li class=\"check-item\"><span class=\"box\"></span><span>浏览器控制台（F12）没有红色报错</span></li></ul>\n<div class=\"callout callout--tip\">\n  <div class=\"callout__title\">下一步</div>\n  <div class=\"callout__body\"><p>项目能跑了，接下来用 AI 把功能补全——这是最省时间也最容易踩坑的一步，下一节讲怎么给 AI 下指令。</p></div>\n</div>",
      "headings": [
        {
          "id": "第-1-步-建文件夹",
          "text": "第 1 步：建文件夹",
          "level": 2
        },
        {
          "id": "第-2-步-规划目录结构",
          "text": "第 2 步：规划目录结构",
          "level": 2
        },
        {
          "id": "第-3-步-写最小可运行页面",
          "text": "第 3 步：写最小可运行页面",
          "level": 2
        },
        {
          "id": "第-4-步-本地预览",
          "text": "第 4 步：本地预览",
          "level": 2
        },
        {
          "id": "第-5-步-初始化-git-仓库",
          "text": "第 5 步：初始化 Git 仓库",
          "level": 2
        },
        {
          "id": "关于提交信息怎么写",
          "text": "关于提交信息怎么写",
          "level": 2
        },
        {
          "id": "自检清单",
          "text": "自检清单",
          "level": 2
        }
      ]
    },
    {
      "key": "04-ai-pairing",
      "shortTitle": "AI 结对编程",
      "title": "用 AI 结对编程：怎么把需求说清楚",
      "excerpt": "配好 Codex 之后，最容易犯的错是把它当搜索引擎用——「帮我写个网站」，然后拿到一堆跑不起来的代码。AI 是执行者，不是读心者。你给的信息量决定了返工次数。",
      "minutes": 4,
      "html": "<h1 id=\"用-ai-结对编程-怎么把需求说清楚\">用 AI 结对编程：怎么把需求说清楚</h1>\n<p>配好 Codex 之后，最容易犯的错是把它当搜索引擎用——「帮我写个网站」，然后拿到一堆跑不起来的代码。AI 是执行者，不是读心者。<strong>你给的信息量决定了返工次数。</strong></p>\n<h2 id=\"一个有效的提问结构\">一个有效的提问结构</h2>\n<p>我摸索出来的模板：<strong>背景 + 目标 + 约束 + 验收标准</strong>。</p>\n<div class=\"code-block\" data-lang=\"text\">\n  <span class=\"code-lang\">text</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">背景：我在做一个纯静态的课程笔记网站，技术栈是原生 HTML/CSS/JS，\n      没有构建工具，要能直接部署到 GitHub Pages。\n目标：给页面加一个左侧目录导航，点击跳转到对应章节，滚动时高亮当前章节。\n约束：不要引入任何第三方库，不要用框架，代码写在一个 app.js 里。\n验收：桌面端侧边栏固定，移动端（宽度 &lt; 768px）变成顶部可横向滑动的标签栏。</code></pre>\n</div>\n<p>对比一下「加个导航」，差别在哪：AI 不用猜技术栈、不用猜能不能引依赖、不用猜响应式怎么处理。<strong>一次说清，省掉三轮返工。</strong></p>\n<h2 id=\"上下文怎么给\">上下文怎么给</h2>\n<p>Codex 能读你的文件，但你要告诉它读哪些。</p>\n<div class=\"code-block\" data-lang=\"text\">\n  <span class=\"code-lang\">text</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">请先读 index.html 和 css/style.css，了解现有的结构，\n然后在 js/main.js 里新增章节高亮逻辑，不要改动已有代码。</code></pre>\n</div>\n<p>关键命令：</p>\n<div class=\"table-wrap\"><table><thead><tr><th>说法</th><th>效果</th></tr></thead><tbody><tr><td>「先读 X 文件」</td><td>限定上下文范围，减少幻觉</td></tr><tr><td>「不要改动已有代码，只新增」</td><td>防止它顺手重构把功能搞坏</td></tr><tr><td>「只给我 diff，不要重写整个文件」</td><td>大文件时更好审查</td></tr><tr><td>「列出你的方案，先别写代码」</td><td>复杂需求先对齐思路</td></tr></tbody></table></div>\n<h2 id=\"一定要做的三件事\">一定要做的三件事</h2>\n<h3 id=\"1-每次改完立即验证\">1. 每次改完立即验证</h3>\n<p>AI 说&quot;已完成&quot;不等于能跑。改完就在浏览器刷新看效果，控制台看报错。<strong>一次只让 AI 改一件事</strong>，改完验证完再改下一件。同时改五处，出问题你根本不知道是哪处引起的。</p>\n<h3 id=\"2-每个可用的版本都提交一次\">2. 每个可用的版本都提交一次</h3>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git add .\ngit commit -m &quot;feat: 添加章节导航和高亮&quot;</code></pre>\n</div>\n<p>这是 AI 编程时代最值钱的习惯。AI 很容易把能跑的代码改坏，有了提交，一条 <code>git checkout .</code> 就能退回上一个好状态。没有提交，你只能对着屏幕后悔。</p>\n<h3 id=\"3-看不懂的代码要问\">3. 看不懂的代码要问</h3>\n<div class=\"code-block\" data-lang=\"text\">\n  <span class=\"code-lang\">text</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">这段代码里的 IntersectionObserver 是做什么的？\n为什么用 rootMargin 而不是直接判断 scrollTop？</code></pre>\n</div>\n<p>不理解的代码不要留着。作业答辩被问&quot;这行什么意思&quot;答不上来，比功能没做完更扣分。</p>\n<h2 id=\"常见失败模式\">常见失败模式</h2>\n<p><strong>幻觉 API。</strong> AI 会编出不存在的函数或参数。报错 <code>xxx is not a function</code> 时，先查官方文档确认这个 API 存在，而不是继续让 AI &quot;修一下&quot;。</p>\n<p><strong>过度设计。</strong> 你说&quot;加个按钮&quot;，它给你整了一套状态管理。直接说「用最简单的方式实现，不要抽象」。</p>\n<p><strong>改坏别的功能。</strong> 改 A 功能导致 B 崩了，是范围没限定。明确说「只改 X 函数内部」。</p>\n<p><strong>上下文过期。</strong> 对话太长后 AI 会忘记早前的约定。开新会话时把关键约定重新贴一遍，或者写进项目根目录的 <code>AGENTS.md</code>，Codex 会自动读取。</p>\n<h2 id=\"用-agents-md-固化约定\">用 AGENTS.md 固化约定</h2>\n<p>在项目根目录放一个 <code>AGENTS.md</code>，写清楚这个项目的规则，AI 每次都会遵守：</p>\n<div class=\"code-block\" data-lang=\"markdown\">\n  <span class=\"code-lang\">markdown</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-markdown\"># 项目约定\n\n- 纯静态项目，不使用任何构建工具和第三方库\n- 所有样式写在 css/style.css，不使用内联 style\n- 所有交互写在 js/main.js，使用原生 DOM API\n- 中文注释，函数上方写明用途\n- 不生成示例数据，不写 console.log 调试语句</code></pre>\n</div>\n<p>这份文件比每次重复解释有效得多。</p>\n<h2 id=\"自检清单\">自检清单</h2>\n<ul><li class=\"check-item\"><span class=\"box\"></span><span>提问包含背景、目标、约束、验收标准</span></li><li class=\"check-item\"><span class=\"box\"></span><span>每次只让 AI 改一个功能点</span></li><li class=\"check-item\"><span class=\"box\"></span><span>改完立即在浏览器验证，看控制台</span></li><li class=\"check-item\"><span class=\"box\"></span><span>每个可用版本都有一次 commit</span></li><li class=\"check-item\"><span class=\"box\"></span><span>项目里有 <code>AGENTS.md</code> 写明约定</span></li><li class=\"check-item\"><span class=\"box\"></span><span>核心代码的每一行都能解释清楚</span></li></ul>",
      "headings": [
        {
          "id": "一个有效的提问结构",
          "text": "一个有效的提问结构",
          "level": 2
        },
        {
          "id": "上下文怎么给",
          "text": "上下文怎么给",
          "level": 2
        },
        {
          "id": "一定要做的三件事",
          "text": "一定要做的三件事",
          "level": 2
        },
        {
          "id": "常见失败模式",
          "text": "常见失败模式",
          "level": 2
        },
        {
          "id": "用-agents-md-固化约定",
          "text": "用 AGENTS.md 固化约定",
          "level": 2
        },
        {
          "id": "自检清单",
          "text": "自检清单",
          "level": 2
        }
      ]
    },
    {
      "key": "05-submit",
      "shortTitle": "作业提交",
      "title": "把作业上传到作业提交站",
      "excerpt": "这一步技术含量最低，但挂科率最高——不是不会传，是命名不对、格式不对、压缩包里混了不该有的东西。我这次就因为压缩包里带上了 node_modules，被要求重交。",
      "minutes": 7,
      "html": "<h1 id=\"把作业上传到作业提交站\">把作业上传到作业提交站</h1>\n<p>这一步技术含量最低，但<strong>挂科率最高</strong>——不是不会传，是命名不对、格式不对、压缩包里混了不该有的东西。我这次就因为压缩包里带上了 <code>node_modules</code>，被要求重交。</p>\n<p>不同课程用的提交站不一样（超星学习通、雨课堂、学校自建平台、GitHub Classroom 等），但底层逻辑完全一致：<strong>在规定时间内，把一个符合命名规范的文件，上传到指定入口。</strong></p>\n<h2 id=\"提交前必做的六项检查\">提交前必做的六项检查</h2>\n<p>按顺序过一遍，能避免 90% 的退回。</p>\n<h3 id=\"1-读清楚作业要求\">1. 读清楚作业要求</h3>\n<p>逐字读，重点看这四项：</p>\n<ul><li><strong>格式</strong>：<code>zip</code> / <code>rar</code> / <code>pdf</code> / 直接贴代码？有的平台不支持 <code>rar</code>，有的限制单文件 50MB</li><li><strong>命名</strong>：<code>学号_姓名_作业1.zip</code> 这种格式必须一字不差，多一个空格都可能被判无效</li><li><strong>内容</strong>：要交源码？要交截图？要交运行说明？要不要交 <code>README</code>？</li><li><strong>截止时间</strong>：注意是 23:59 还是 24:00，平台时间可能有偏差，别卡最后一分钟</li></ul>\n<h3 id=\"2-清理项目文件\">2. 清理项目文件</h3>\n<p>压缩之前，先删掉这些东西：</p>\n<div class=\"code-block\" data-lang=\"\">\n  \n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-plain\">node_modules/     ← 通常几百 MB，绝对不能打包\n.git/             ← 版本库，一般不交（除非要求交提交历史）\ndist/ build/      ← 构建产物，除非要求交\n.DS_Store Thumbs.db\n*.log\n.env              ← 里面有密钥，绝对不能交</code></pre>\n</div>\n<p><code>.gitignore</code> 对压缩不起作用，得手动删或者用命令排除。</p>\n<h3 id=\"3-打压缩包\">3. 打压缩包</h3>\n<p>Windows 里选中文件夹 → 右键 → 压缩为 ZIP。注意<strong>压缩的是项目文件夹本身</strong>，不是文件夹里的文件散着打。</p>\n<p>正确结构：</p>\n<div class=\"code-block\" data-lang=\"\">\n  \n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-plain\">学号_姓名_作业1.zip\n└─ homework-01/\n   ├─ index.html\n   ├─ css/\n   └─ js/</code></pre>\n</div>\n<p>错误结构（解压后一堆文件散在当前目录，老师找不到项目根）：</p>\n<div class=\"code-block\" data-lang=\"\">\n  \n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-plain\">学号_姓名_作业1.zip\n├─ index.html\n├─ css/\n└─ js/</code></pre>\n</div>\n<p>命令行打包时可以排除指定目录：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\"># 排除 node_modules 和 .git\nzip -r 学号_姓名_作业1.zip homework-01 -x &quot;*/node_modules/*&quot; &quot;*/.git/*&quot;</code></pre>\n</div>\n<h3 id=\"4-自测解压\">4. 自测解压</h3>\n<p>把压缩包解压到一个<strong>新目录</strong>，双击 <code>index.html</code> 看能不能正常显示。这一步能发现&quot;我本地能跑是因为路径指到了别处&quot;的问题。</p>\n<h3 id=\"5-截图\">5. 截图</h3>\n<p>大多数作业要求附运行效果图。截图要包含：</p>\n<ul><li>浏览器地址栏（证明是本地跑起来的）</li><li>页面完整内容</li><li>控制台无报错（F12 打开，如果有报错先修掉再截）</li></ul>\n<p>建议截 2–3 张：首页、核心功能、控制台。</p>\n<h3 id=\"6-写运行说明\">6. 写运行说明</h3>\n<p>在项目根目录放 <code>README.md</code>，写清楚：</p>\n<div class=\"code-block\" data-lang=\"markdown\">\n  <span class=\"code-lang\">markdown</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-markdown\"># 作业一：个人主页\n\n## 运行方式\n直接双击 index.html，或在项目目录执行：\n    python -m http.server 8000\n然后访问 http://localhost:8000\n\n## 技术栈\n原生 HTML / CSS / JavaScript，无第三方依赖\n\n## 已实现功能\n- 响应式布局\n- 深色模式切换（记忆用户选择）\n- 章节导航与滚动高亮\n\n## 目录说明\n- index.html  入口页面\n- css/        样式\n- js/         交互逻辑</code></pre>\n</div>\n<p>老师/助教批改时看的是这份说明，写得清楚大概率多拿分。</p>\n<h2 id=\"上传流程\">上传流程</h2>\n<p>以常见的平台为例，通用步骤：</p>\n<ol><li>登录提交站，进入对应课程 → 作业列表</li><li>找到本次作业，点「提交」或「上传附件」</li><li>选择压缩包，<strong>等待上传进度到 100%</strong></li><li>看清楚是否有「确认提交」的二次按钮，很多平台上传 ≠ 提交</li><li>提交后<strong>刷新页面</strong>，确认状态变成「已提交」，记下提交时间</li><li>截图保存提交成功的页面</li></ol>\n<div class=\"callout callout--danger\">\n  <div class=\"callout__title\">三个血泪教训</div>\n  <div class=\"callout__body\"><p><strong>1. 上传成功 ≠ 提交成功。</strong> 有的平台要再点一次&quot;提交作业&quot;，没点等于没交。</p>\n<p><strong>2. 不要卡最后一分钟。</strong> 截止前十分钟平台必然拥堵，上传失败你连重试的时间都没有。</p>\n<p><strong>3. 提交后一定要重新下载自己的附件检查。</strong> 我见过压缩包损坏、上传了空文件的案例，重新下载一次、解压一次，一分钟买个安心。</p></div>\n</div>\n<h2 id=\"如果平台支持-git-提交-github-classroom\">如果平台支持 Git 提交（GitHub Classroom）</h2>\n<p>有些课程用 GitHub Classroom：点作业链接 → 自动 fork 一个私有仓库 → 你 clone 下来写代码 → push 上去，老师按最后一次提交时间批改。</p>\n<p>流程：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git clone https://github.com/课程组织/作业名-你的用户名.git\ncd 作业名-你的用户名\n# 写代码...\ngit add .\ngit commit -m &quot;feat: 完成作业&quot;\ngit push origin main</code></pre>\n</div>\n<p>这种情况下<strong>提交时间就是 push 时间</strong>，所以务必在截止前完成推送，而不是在本地改完就算了。</p>\n<h2 id=\"常见退回原因对照表\">常见退回原因对照表</h2>\n<div class=\"table-wrap\"><table><thead><tr><th>现象</th><th>原因</th><th>解决</th></tr></thead><tbody><tr><td>附件上传失败</td><td>文件超过大小限制</td><td>删掉 <code>node_modules</code> 重新打包</td></tr><tr><td>老师打不开</td><td>用了 <code>rar</code>，平台/老师电脑不支持</td><td>改用 <code>zip</code></td></tr><tr><td>页面空白</td><td>用了绝对路径 <code>/css/style.css</code></td><td>改成相对路径</td></tr><tr><td>页面空白</td><td>路径里有中文，编码错乱</td><td>全英文路径</td></tr><tr><td>判为未交</td><td>只上传未点提交</td><td>重新提交并截图</td></tr><tr><td>被判抄袭</td><td>混入了别人的代码或模板</td><td>说明 AI 使用情况，保留自己的提交历史</td></tr><tr><td>附件名不符</td><td>多了空格或下划线</td><td>严格按模板命名</td></tr></tbody></table></div>\n<h2 id=\"关于-ai-生成代码的学术规范\">关于 AI 生成代码的学术规范</h2>\n<p>现在大部分课程允许用 AI 辅助，但通常要求<strong>声明</strong>。建议在 <code>README.md</code> 里加一小节：</p>\n<div class=\"code-block\" data-lang=\"markdown\">\n  <span class=\"code-lang\">markdown</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-markdown\">## AI 使用说明\n本项目使用 Codex（DeepSeek 模型）辅助完成：\n- 页面布局的初始结构由 AI 生成，后经手动调整\n- 章节高亮逻辑参考 AI 建议，自行修改适配\n- 所有代码均已理解并能解释</code></pre>\n</div>\n<p>主动声明远比被查出来好。而且保留 Git 提交历史（多次渐进式提交）本身就是&quot;你自己做的&quot;最好证据。</p>\n<h2 id=\"自检清单\">自检清单</h2>\n<ul><li class=\"check-item\"><span class=\"box\"></span><span>文件格式符合要求（zip，不是 rar）</span></li><li class=\"check-item\"><span class=\"box\"></span><span>命名一字不差（学号_姓名_作业N）</span></li><li class=\"check-item\"><span class=\"box\"></span><span>压缩包内是项目文件夹，不是散文件</span></li><li class=\"check-item\"><span class=\"box\"></span><span>已排除 <code>node_modules</code>、<code>.git</code>、<code>.env</code></span></li><li class=\"check-item\"><span class=\"box\"></span><span>解压到新目录能正常打开</span></li><li class=\"check-item\"><span class=\"box\"></span><span>截图包含地址栏和完整页面</span></li><li class=\"check-item\"><span class=\"box\"></span><span><code>README.md</code> 有运行说明</span></li><li class=\"check-item\"><span class=\"box\"></span><span>刷新确认状态为「已提交」并截图留证</span></li></ul>",
      "headings": [
        {
          "id": "提交前必做的六项检查",
          "text": "提交前必做的六项检查",
          "level": 2
        },
        {
          "id": "上传流程",
          "text": "上传流程",
          "level": 2
        },
        {
          "id": "如果平台支持-git-提交-github-classroom",
          "text": "如果平台支持 Git 提交（GitHub Classroom）",
          "level": 2
        },
        {
          "id": "常见退回原因对照表",
          "text": "常见退回原因对照表",
          "level": 2
        },
        {
          "id": "关于-ai-生成代码的学术规范",
          "text": "关于 AI 生成代码的学术规范",
          "level": 2
        },
        {
          "id": "自检清单",
          "text": "自检清单",
          "level": 2
        }
      ]
    },
    {
      "key": "06-deploy-github",
      "shortTitle": "部署到 GitHub",
      "title": "把项目部署到 GitHub",
      "excerpt": "部署分两层意思：代码托管（代码能在 GitHub 上看到）和在线访问（别人打开一个网址就能用）。GitHub Pages 让这两件事同时免费实现。",
      "minutes": 12,
      "html": "<h1 id=\"把项目部署到-github\">把项目部署到 GitHub</h1>\n<p>部署分两层意思：<strong>代码托管</strong>（代码能在 GitHub 上看到）和<strong>在线访问</strong>（别人打开一个网址就能用）。GitHub Pages 让这两件事同时免费实现。</p>\n<p>分三步走：建仓库 → 推送代码 → 开启 Pages。最后再讲更新流程和常见报错。</p>\n<h2 id=\"第-1-步-在-github-上建仓库\">第 1 步：在 GitHub 上建仓库</h2>\n<p>登录 GitHub，右上角 <code>+</code> → <strong>New repository</strong>。</p>\n<div class=\"table-wrap\"><table><thead><tr><th>字段</th><th>填什么</th><th>说明</th></tr></thead><tbody><tr><td>Repository name</td><td><code>my-first-project</code></td><td>全小写，用连字符分隔，不要中文和空格</td></tr><tr><td>Description</td><td>一句话说明</td><td>可选</td></tr><tr><td>Public / Private</td><td><strong>Public</strong></td><td>私人仓库要付费才能用 Pages</td></tr><tr><td>Add a README file</td><td><strong>不勾</strong></td><td>勾了会导致第一次 push 冲突</td></tr><tr><td>Add .gitignore</td><td><strong>None</strong></td><td>本地已经有 <code>.gitignore</code> 了</td></tr><tr><td>Choose a license</td><td>可选</td><td>MIT 最宽松</td></tr></tbody></table></div>\n<div class=\"callout callout--warn\">\n  <div class=\"callout__title\">为什么不勾 README</div>\n  <div class=\"callout__body\"><p>勾了 README，GitHub 会先生成一次提交，你的本地仓库和远程仓库就成了两条<strong>无关的历史</strong>，直接 push 会被拒绝并提示 <code>fetch first</code>。新手 90% 的第一次 push 失败都是这个原因。</p>\n<p>如果已经勾了，见文末「报错处理」里的解决方案。</p></div>\n</div>\n<p>建完页面会显示仓库地址：</p>\n<div class=\"code-block\" data-lang=\"\">\n  \n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-plain\">https://github.com/你的用户名/my-first-project.git</code></pre>\n</div>\n<h2 id=\"第-2-步-关联并推送\">第 2 步：关联并推送</h2>\n<p>在项目目录里执行。先确认当前分支叫 <code>main</code>（GitHub 默认用 <code>main</code>，老的 Git 默认 <code>master</code>）：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git branch -M main</code></pre>\n</div>\n<p>关联远程仓库：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git remote add origin https://github.com/你的用户名/my-first-project.git</code></pre>\n</div>\n<p>验证一下关联对不对：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git remote -v</code></pre>\n</div>\n<p>应该显示两行 <code>fetch</code> 和 <code>push</code>，地址是你的仓库。然后推送：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git push -u origin main</code></pre>\n</div>\n<p><code>-u</code> 的作用是记住这次关联，以后直接 <code>git push</code> 就行。</p>\n<h3 id=\"认证-现在不能用密码了\">认证：现在不能用密码了</h3>\n<p>2021 年 8 月之后，GitHub 关闭了密码认证。push 时会弹窗要凭据，<strong>密码位置要填 Personal Access Token（PAT）</strong>，不是登录密码。</p>\n<p>生成 PAT：</p>\n<ol><li>GitHub 右上角头像 → <strong>Settings</strong></li><li>左侧拉到最底 → <strong>Developer settings</strong></li><li><strong>Personal access tokens</strong> → <strong>Tokens (classic)</strong> → <strong>Generate new token</strong></li><li>Note 随便填，Expiration 建议 90 天</li><li>勾选权限：至少 <code>repo</code>（全选这一项即可）</li><li>生成后<strong>复制</strong>，这串 <code>ghp_</code> 开头的只显示一次</li></ol>\n<p>push 时弹窗：用户名填 GitHub 用户名，密码填这串 token。</p>\n<p>想免去每次输入，可以配置凭据缓存：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\"># Windows\ngit config --global credential.helper manager\n\n# macOS\ngit config --global credential.helper osxkeychain\n\n# Linux（缓存 1 小时）\ngit config --global credential.helper 'cache --timeout=3600'</code></pre>\n</div>\n<div class=\"callout callout--danger\">\n  <div class=\"callout__title\">Token 也是密码</div>\n  <div class=\"callout__body\"><p><code>ghp_</code> 开头的 token 权限等同账号。不要写进代码、不要提交、不要发群里。GitHub 检测到泄露会自动吊销。</p></div>\n</div>\n<h3 id=\"用-ssh-更省事-可选\">用 SSH 更省事（可选）</h3>\n<p>不想每次输 token，可以配 SSH 密钥：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">ssh-keygen -t ed25519 -C &quot;你的邮箱&quot;\n# 一路回车，passphrase 可以留空\ncat ~/.ssh/id_ed25519.pub</code></pre>\n</div>\n<p>复制输出的整段公钥，粘到 GitHub → Settings → <strong>SSH and GPG keys</strong> → New SSH key。</p>\n<p>测试连接：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">ssh -T git@github.com</code></pre>\n</div>\n<p>看到 <code>Hi 用户名! You've successfully authenticated</code> 就成功了。然后把远程地址换成 SSH 形式：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git remote set-url origin git@github.com:你的用户名/my-first-project.git</code></pre>\n</div>\n<p>之后 push 不再需要任何验证。</p>\n<h2 id=\"第-3-步-开启-github-pages\">第 3 步：开启 GitHub Pages</h2>\n<p>代码推上去之后，仓库里能看到你的文件，但还不能通过网址访问。要开 Pages：</p>\n<ol><li>进入仓库 → <strong>Settings</strong> → 左侧 <strong>Pages</strong></li><li><strong>Source</strong> 选 <code>Deploy from a branch</code></li><li><strong>Branch</strong> 选 <code>main</code>，目录选 <code>/ (root)</code></li><li>点 <strong>Save</strong></li></ol>\n<p>等 1–3 分钟（第一次可能要 5 分钟），页面顶部会出现你的网址：</p>\n<div class=\"code-block\" data-lang=\"\">\n  \n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-plain\">https://你的用户名.github.io/my-first-project/</code></pre>\n</div>\n<p>刷新这个地址直到能打开。之后每次 push 到 <code>main</code>，Pages 会自动重新构建，一般 1 分钟内生效。</p>\n<div class=\"callout callout--tip\">\n  <div class=\"callout__title\">首页必须是 index.html</div>\n  <div class=\"callout__body\"><p>Pages 访问 <code>/my-first-project/</code> 时会找 <code>index.html</code>。没有这个文件就显示 404，或者在仓库根目录放一个跳转页。</p></div>\n</div>\n<h3 id=\"如果页面打开了但样式全丢\">如果页面打开了但样式全丢</h3>\n<p>打开 F12 看 Network，CSS 是 404。原因是引用路径写成了绝对路径：</p>\n<div class=\"code-block\" data-lang=\"html\">\n  <span class=\"code-lang\">html</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-html\">&lt;!-- 错：会去 用户名.github.io/css/style.css 找 --&gt;\n&lt;link rel=&quot;stylesheet&quot; href=&quot;/css/style.css&quot;&gt;\n\n&lt;!-- 对：相对当前页面找 --&gt;\n&lt;link rel=&quot;stylesheet&quot; href=&quot;css/style.css&quot;&gt;</code></pre>\n</div>\n<p>因为 Pages 的站点在 <code>/my-first-project/</code> 这个<strong>子路径</strong>下，<code>/</code> 指向的是域名根，不是项目根。全部改成相对路径即可。</p>\n<h2 id=\"日常更新流程\">日常更新流程</h2>\n<p>改完代码后三行命令：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git add .\ngit commit -m &quot;fix: 修正移动端导航遮挡问题&quot;\ngit push</code></pre>\n</div>\n<p>刷新网页，一分钟后看到更新。</p>\n<p>看当前状态和历史：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git status          # 哪些文件改了\ngit log --oneline   # 提交历史\ngit diff            # 具体改了什么</code></pre>\n</div>\n<h2 id=\"报错处理\">报错处理</h2>\n<h3 id=\"rejected-main-main-fetch-first\"><code>! [rejected] main -&gt; main (fetch first)</code></h3>\n<p>远程有本地没有的提交（通常是建仓库时勾了 README）。</p>\n<p><strong>方案一（推荐，保留远程内容）：</strong></p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git pull origin main --allow-unrelated-histories\n# 解决可能的冲突后\ngit push origin main</code></pre>\n</div>\n<p><strong>方案二（本地内容为准，远程历史丢掉）：</strong></p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git push -u origin main --force</code></pre>\n</div>\n<div class=\"callout callout--danger\">\n  <div class=\"callout__title\">--force 会覆盖远程</div>\n  <div class=\"callout__body\"><p>只在明确知道远程没有重要内容时用。团队协作里慎用，会清掉别人的提交。</p></div>\n</div>\n<h3 id=\"fatal-remote-origin-already-exists\"><code>fatal: remote origin already exists</code></h3>\n<p>已经关联过远程仓库了，改地址用：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git remote set-url origin 新的仓库地址</code></pre>\n</div>\n<p>或者先删再加：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git remote remove origin\ngit remote add origin 新地址</code></pre>\n</div>\n<h3 id=\"support-for-password-authentication-was-removed\"><code>Support for password authentication was removed</code></h3>\n<p>密码位置填了登录密码。改成 PAT（见上文第 2 步）。</p>\n<h3 id=\"permission-denied-publickey\"><code>Permission denied (publickey)</code></h3>\n<p>SSH 密钥没配好，或者公钥没加到 GitHub。重新执行 <code>ssh-keygen</code> 并把 <code>.pub</code> 内容贴到 GitHub。</p>\n<h3 id=\"pages-一直-404\">Pages 一直 404</h3>\n<p>按顺序排查：</p>\n<ol><li>Settings → Pages 里 Branch 选了没有？显示 &quot;Your site is live at...&quot; 了吗？</li><li>文件名是 <code>index.html</code> 吗（大小写敏感，Linux 服务器上 <code>Index.html</code> 不算）？</li><li>仓库是 Public 吗？Private 仓库的 Pages 需要付费计划。</li><li>等够 5 分钟，去看 Actions 标签页有没有构建失败的红色 ✗。</li></ol>\n<h3 id=\"推上去发现提交了不该提交的文件\">推上去发现提交了不该提交的文件</h3>\n<p><code>.env</code> 或 <code>node_modules</code> 已经进仓库了，光加 <code>.gitignore</code> 没用（Git 已经在跟踪它）。要从索引里移除：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git rm -r --cached node_modules\ngit rm --cached .env\ngit commit -m &quot;chore: 移除误提交的文件&quot;\ngit push</code></pre>\n</div>\n<p>如果是<strong>密钥泄露</strong>，光删不够——历史里还留着。要立刻去平台<strong>吊销那个 Key</strong>，然后考虑用 <code>git filter-repo</code> 清理历史。简单项目的替代方案是删掉仓库重建。</p>\n<h2 id=\"完整命令速查-从零到上线\">完整命令速查（从零到上线）</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\"># 1. 本地初始化\ncd D:/code/my-first-project\ngit init\ngit branch -M main\n\n# 2. 首次提交\ngit add .\ngit commit -m &quot;feat: 初始化项目&quot;\n\n# 3. 关联远程（先在 GitHub 建好空仓库）\ngit remote add origin https://github.com/用户名/仓库名.git\n\n# 4. 推送\ngit push -u origin main\n\n# 5. 去 GitHub Settings → Pages 开启 main 分支\n# 6. 访问 https://用户名.github.io/仓库名/</code></pre>\n</div>\n<h2 id=\"自检清单\">自检清单</h2>\n<ul><li class=\"check-item\"><span class=\"box\"></span><span>仓库是 Public</span></li><li class=\"check-item\"><span class=\"box\"></span><span>建仓时没勾 README / .gitignore</span></li><li class=\"check-item\"><span class=\"box\"></span><span>本地分支是 <code>main</code></span></li><li class=\"check-item\"><span class=\"box\"></span><span><code>git remote -v</code> 地址正确</span></li><li class=\"check-item\"><span class=\"box\"></span><span>push 用的是 PAT 或 SSH，不是密码</span></li><li class=\"check-item\"><span class=\"box\"></span><span>Pages 的 Source 设为 <code>main</code> / <code>/ (root)</code></span></li><li class=\"check-item\"><span class=\"box\"></span><span>能打开 <code>https://用户名.github.io/仓库名/</code> 且样式正常</span></li><li class=\"check-item\"><span class=\"box\"></span><span>知道改完代码怎么更新（add / commit / push）</span></li></ul>\n<div class=\"callout callout--tip\">\n  <div class=\"callout__title\">这份笔记就是活例子</div>\n  <div class=\"callout__body\"><p>你现在看的这个网站，就是用上面这套流程部署的：</p>\n<ul><li>仓库：<code>https://github.com/Zengjia12/ai-learning-notes</code></li><li>线上：<code>https://zengjia12.github.io/ai-learning-notes/</code></li></ul>\n<p>从建仓库到能在浏览器打开，全程不到十分钟。第一次配置 Pages 时构建花了约一分钟，之后每次 push 大约半分钟生效。</p></div>\n</div>",
      "headings": [
        {
          "id": "第-1-步-在-github-上建仓库",
          "text": "第 1 步：在 GitHub 上建仓库",
          "level": 2
        },
        {
          "id": "第-2-步-关联并推送",
          "text": "第 2 步：关联并推送",
          "level": 2
        },
        {
          "id": "第-3-步-开启-github-pages",
          "text": "第 3 步：开启 GitHub Pages",
          "level": 2
        },
        {
          "id": "日常更新流程",
          "text": "日常更新流程",
          "level": 2
        },
        {
          "id": "报错处理",
          "text": "报错处理",
          "level": 2
        },
        {
          "id": "完整命令速查-从零到上线",
          "text": "完整命令速查（从零到上线）",
          "level": 2
        },
        {
          "id": "自检清单",
          "text": "自检清单",
          "level": 2
        }
      ]
    },
    {
      "key": "07-git-cheatsheet",
      "shortTitle": "Git 速查",
      "title": "Git 命令速查与场景手册",
      "excerpt": "背命令没用，按场景记才管用。下面每一条都是\"我想做某件事 → 敲这几行\"。",
      "minutes": 7,
      "html": "<h1 id=\"git-命令速查与场景手册\">Git 命令速查与场景手册</h1>\n<p>背命令没用，按<strong>场景</strong>记才管用。下面每一条都是&quot;我想做某件事 → 敲这几行&quot;。</p>\n<h2 id=\"日常三件套\">日常三件套</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git status              # 我现在处于什么状态（最常用，迷路了就敲它）\ngit add .               # 把所有改动加入暂存区\ngit commit -m &quot;说明&quot;    # 提交\ngit push                # 推到远程\ngit pull                # 拉取远程更新</code></pre>\n</div>\n<p><code>git status</code> 是安全词。任何时候不知道发生了什么，先敲它，它会告诉你哪些文件改了、在哪个分支、有没有冲突。</p>\n<h2 id=\"场景-提交前发现改错了-想撤销\">场景：提交前发现改错了，想撤销</h2>\n<p><strong>还没 <code>git add</code></strong>（改动还在工作区）：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git checkout -- 文件名      # 丢弃这个文件的改动\ngit checkout .             # 丢弃全部改动（危险，不可恢复）</code></pre>\n</div>\n<p>新版 Git 推荐写法：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git restore 文件名\ngit restore .</code></pre>\n</div>\n<p><strong>已经 <code>git add</code> 但还没 commit</strong>：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git restore --staged 文件名   # 从暂存区撤出，改动还保留</code></pre>\n</div>\n<p><strong>已经 commit 但还没 push</strong>：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git reset --soft HEAD~1     # 撤销提交，改动保留在暂存区\ngit reset --mixed HEAD~1    # 撤销提交，改动保留在工作区（默认）\ngit reset --hard HEAD~1     # 撤销提交并丢弃改动（危险）</code></pre>\n</div>\n<p><strong>已经 push 了</strong>：不要 reset，会破坏别人的历史。用反向提交：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git revert 提交哈希</code></pre>\n</div>\n<h2 id=\"场景-想看看我改了什么\">场景：想看看我改了什么</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git diff                    # 工作区 vs 暂存区\ngit diff --staged           # 暂存区 vs 最后一次提交\ngit diff HEAD               # 工作区 vs 最后一次提交\ngit log --oneline -10       # 最近 10 条提交\ngit log --oneline --graph   # 带分支图\ngit show 提交哈希            # 看某次提交的具体改动</code></pre>\n</div>\n<h2 id=\"场景-分支操作\">场景：分支操作</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git branch                  # 列出本地分支\ngit branch 新分支名          # 创建分支\ngit checkout -b 新分支名     # 创建并切换（最常用）\ngit switch 分支名            # 切换（新版推荐）\ngit merge 分支名             # 把某分支合并到当前分支\ngit branch -d 分支名         # 删除已合并的分支</code></pre>\n</div>\n<p>作业场景下分支用得不多，但改大功能前开个分支是好习惯：改坏了直接切回 <code>main</code>，不用慌。</p>\n<h2 id=\"场景-远程仓库相关\">场景：远程仓库相关</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git remote -v                        # 看远程地址\ngit remote add origin 地址            # 添加远程\ngit remote set-url origin 新地址      # 改地址\ngit remote remove origin             # 删除远程\ngit push -u origin main              # 首次推送并建立跟踪\ngit push                             # 之后直接推\ngit pull origin main                 # 拉取并合并\ngit fetch origin                     # 只拉取不合并（更安全）</code></pre>\n</div>\n<h2 id=\"场景-文件已经在仓库里-但我想让-git-忽略它\">场景：文件已经在仓库里，但我想让 Git 忽略它</h2>\n<p>加 <code>.gitignore</code> 对已跟踪文件无效，要先从索引移除：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git rm --cached 文件名\ngit rm -r --cached 目录名\ngit commit -m &quot;chore: 停止跟踪 xxx&quot;</code></pre>\n</div>\n<p>文件本身还在磁盘上，只是 Git 不再管它。</p>\n<h2 id=\"场景-改了文件名大小写没生效\">场景：改了文件名大小写没生效</h2>\n<p>Git 在 Windows 上默认忽略大小写变化：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git mv 旧名 新名\n# 或者\ngit config core.ignorecase false</code></pre>\n</div>\n<h2 id=\"场景-冲突了怎么办\">场景：冲突了怎么办</h2>\n<p><code>git pull</code> 或 <code>git merge</code> 后提示 <code>CONFLICT</code>，文件里会出现：</p>\n<div class=\"code-block\" data-lang=\"\">\n  \n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-plain\">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD\n你的改动\n=======\n别人的改动\n&gt;&gt;&gt;&gt;&gt;&gt;&gt; origin/main</code></pre>\n</div>\n<p>处理步骤：</p>\n<ol><li>打开冲突文件，手动决定保留哪部分，删掉 <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>、<code>=======</code>、<code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code> 这三行标记</li><li>保存文件</li><li><code>git add 冲突文件</code></li><li><code>git commit</code></li></ol>\n<p>想放弃这次合并，回到合并前：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git merge --abort</code></pre>\n</div>\n<h2 id=\"场景-commit-信息写错了-还没-push\">场景：commit 信息写错了（还没 push）</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git commit --amend -m &quot;新的说明&quot;</code></pre>\n</div>\n<div class=\"callout callout--warn\">\n  <div class=\"callout__title\">注意</div>\n  <div class=\"callout__body\"><p><code>--amend</code> 会改写提交哈希。如果已经 push 过，需要 force push，团队协作里会造成麻烦。个人作业仓库无所谓。</p></div>\n</div>\n<h2 id=\"场景-想看某一行代码是谁写的\">场景：想看某一行代码是谁写的</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git blame 文件名</code></pre>\n</div>\n<p>输出每行前面带提交哈希、作者、时间。排查&quot;这行为什么这么写&quot;很有用。</p>\n<h2 id=\"场景-仓库越来越大-历史太乱想重来\">场景：仓库越来越大，历史太乱想重来</h2>\n<p>个人作业项目的极简做法：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">rm -rf .git          # 删掉所有版本历史\ngit init\ngit branch -M main\ngit add .\ngit commit -m &quot;feat: 重新初始化&quot;\ngit remote add origin 地址\ngit push -u origin main --force</code></pre>\n</div>\n<div class=\"callout callout--danger\">\n  <div class=\"callout__title\">这会永久丢失所有历史</div>\n  <div class=\"callout__body\"><p>只在个人项目、确定不需要回溯时这么做。团队仓库绝对不行。</p></div>\n</div>\n<h2 id=\"一张图记住-git-的四个区域\">一张图记住 Git 的四个区域</h2>\n<div class=\"code-block\" data-lang=\"text\">\n  <span class=\"code-lang\">text</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">工作区            暂存区            本地仓库          远程仓库\n(你的文件)  --add--&gt;  (index)  --commit--&gt;  (.git)  --push--&gt;  (GitHub)\n              &lt;--restore--        &lt;--reset--         &lt;--pull--</code></pre>\n</div>\n<ul><li>文件在<strong>工作区</strong>被修改 → <code>git status</code> 显示红色</li><li><code>git add</code> 后进入<strong>暂存区</strong> → 显示绿色</li><li><code>git commit</code> 后进入<strong>本地仓库</strong> → 有历史记录了</li><li><code>git push</code> 后同步到<strong>远程</strong> → 别人能看到了</li></ul>\n<p>理解这四个区域，上面所有命令都不用背——你只是在四个格子之间搬东西。</p>\n<h2 id=\"最容易记住的三条建议\">最容易记住的三条建议</h2>\n<ol><li><strong>提交要小、要勤。</strong> 一个功能一次提交，别攒一天再提交。</li><li><strong>push 前先 pull。</strong> 养成习惯，能避免绝大多数 rejected。</li><li><strong>不确定就先 <code>git status</code> 和 <code>git log</code>。</strong> 看清楚再动手，比事后恢复便宜得多。</li></ol>",
      "headings": [
        {
          "id": "日常三件套",
          "text": "日常三件套",
          "level": 2
        },
        {
          "id": "场景-提交前发现改错了-想撤销",
          "text": "场景：提交前发现改错了，想撤销",
          "level": 2
        },
        {
          "id": "场景-想看看我改了什么",
          "text": "场景：想看看我改了什么",
          "level": 2
        },
        {
          "id": "场景-分支操作",
          "text": "场景：分支操作",
          "level": 2
        },
        {
          "id": "场景-远程仓库相关",
          "text": "场景：远程仓库相关",
          "level": 2
        },
        {
          "id": "场景-文件已经在仓库里-但我想让-git-忽略它",
          "text": "场景：文件已经在仓库里，但我想让 Git 忽略它",
          "level": 2
        },
        {
          "id": "场景-改了文件名大小写没生效",
          "text": "场景：改了文件名大小写没生效",
          "level": 2
        },
        {
          "id": "场景-冲突了怎么办",
          "text": "场景：冲突了怎么办",
          "level": 2
        },
        {
          "id": "场景-commit-信息写错了-还没-push",
          "text": "场景：commit 信息写错了（还没 push）",
          "level": 2
        },
        {
          "id": "场景-想看某一行代码是谁写的",
          "text": "场景：想看某一行代码是谁写的",
          "level": 2
        },
        {
          "id": "场景-仓库越来越大-历史太乱想重来",
          "text": "场景：仓库越来越大，历史太乱想重来",
          "level": 2
        },
        {
          "id": "一张图记住-git-的四个区域",
          "text": "一张图记住 Git 的四个区域",
          "level": 2
        },
        {
          "id": "最容易记住的三条建议",
          "text": "最容易记住的三条建议",
          "level": 2
        }
      ]
    },
    {
      "key": "08-faq",
      "shortTitle": "常见问题",
      "title": "常见问题与术语表",
      "excerpt": "这一节收录我这轮学习里真正卡住过的问题，以及几个必须搞懂的术语。",
      "minutes": 7,
      "html": "<h1 id=\"常见问题与术语表\">常见问题与术语表</h1>\n<p>这一节收录我这轮学习里真正卡住过的问题，以及几个必须搞懂的术语。</p>\n<h2 id=\"关于-api-与计费\">关于 API 与计费</h2>\n<h3 id=\"为什么-codex-里能聊但一让它改文件就失败\">为什么 Codex 里能聊但一让它改文件就失败？</h3>\n<p>大概率是<strong>目录信任</strong>问题。Codex 出于安全考虑，不会自动改动未经信任的目录。在它提示时确认信任，或者启动时指定项目目录：<code>codex</code>（在项目目录内执行）。</p>\n<h3 id=\"api-key-泄露了怎么办\">API Key 泄露了怎么办？</h3>\n<p>立刻去 <a href=\"https://platform.deepseek.com\" target=\"_blank\" rel=\"noopener noreferrer\">platform.deepseek.com</a> <strong>删除那个 Key</strong>，重新生成。删除是即时生效的，旧 Key 立刻作废。</p>\n<p>然后处理仓库：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <span class=\"code-lang\">bash</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git rm --cached .env\ngit commit -m &quot;chore: 移除密钥&quot;\ngit push</code></pre>\n</div>\n<p>但历史里还有。如果是个人项目，最快是删仓库重建。如果已经被人刷了额度，联系客服说明情况。</p>\n<p><strong>防患于未然</strong>：前端代码里永远不出现 Key。所有需要 Key 的请求都经过自己的后端转发。</p>\n<h3 id=\"余额不足会怎样\">余额不足会怎样？</h3>\n<p>接口返回 <code>402 Insufficient Balance</code>。Codex 里表现为请求失败、提示错误。去控制台充值即可。</p>\n<h3 id=\"一个-key-能用几个应用\">一个 Key 能用几个应用？</h3>\n<p>技术上不限，但按用量计费（输入 token + 输出 token）。建议按用途分开建 Key（比如一个给 Codex、一个给脚本），出问题时好排查，泄露时也只影响一个。</p>\n<h2 id=\"关于-codex-配置\">关于 Codex 配置</h2>\n<h3 id=\"改了-config-toml-没生效\">改了 config.toml 没生效？</h3>\n<p>按这个顺序查：</p>\n<ol><li>文件是不是在 <code>~/.codex/config.toml</code>（用户主目录），不是项目目录</li><li>TOML 语法有没有错——顶层字段写到 <code>[section]</code> 后面去了</li><li>改完是否重启了 Codex 客户端</li><li>启动 banner 上显示的模型名是什么</li></ol>\n<h3 id=\"想临时切换模型怎么办\">想临时切换模型怎么办？</h3>\n<p>Codex 支持 profile。在 <code>config.toml</code> 里加：</p>\n<div class=\"code-block\" data-lang=\"toml\">\n  <span class=\"code-lang\">toml</span>\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-toml\">[profiles.pro]\nmodel = &quot;deepseek-v4-pro&quot;\nmodel_provider = &quot;deepseek&quot;\nmodel_reasoning_effort = &quot;high&quot;</code></pre>\n</div>\n<p>启动时指定：<code>codex --profile pro</code>。</p>\n<h3 id=\"怎么恢复成官方配置\">怎么恢复成官方配置？</h3>\n<p>两种方式：跑脚本选第 9 项；或者从 <code>~/.codex/backup-deepseek/</code> 里把备份的 <code>config.toml</code> 拷回去。</p>\n<h2 id=\"关于部署\">关于部署</h2>\n<h3 id=\"github-pages-和普通服务器有什么区别\">GitHub Pages 和普通服务器有什么区别？</h3>\n<p>Pages 只托管<strong>静态文件</strong>（HTML/CSS/JS/图片）。没有后端、不能跑 Python/Node 服务端代码、不能连数据库。</p>\n<p>需要后端怎么办？前端仍放 Pages，后端找其他服务（云函数、Render、Railway 等）。或者干脆用带后端的托管平台整体部署。</p>\n<h3 id=\"部署后打开是空白的白屏\">部署后打开是空白的白屏</h3>\n<p>按这个顺序排查，基本能定位：</p>\n<ol><li>F12 → Console 看红色报错。<code>404</code> 说明路径错，<code>SyntaxError</code> 说明代码语法错</li><li>F12 → Network 看哪个文件加载失败</li><li>检查所有引用路径是不是相对路径（不能以 <code>/</code> 开头）</li><li>检查文件名大小写（<code>Style.css</code> ≠ <code>style.css</code>）</li><li>本地 <code>http.server</code> 起服务再试一次，排除浏览器缓存</li></ol>\n<h3 id=\"每次-push-都要等一两分钟才生效\">每次 push 都要等一两分钟才生效？</h3>\n<p>正常。Pages 有构建队列，免费额度下一般 1–3 分钟。可以在仓库 <strong>Actions</strong> 标签页看构建进度和失败原因。</p>\n<h3 id=\"能不能用自己的域名\">能不能用自己的域名？</h3>\n<p>可以。Settings → Pages → Custom domain 填域名，然后在域名服务商那里加一条 CNAME 记录指向 <code>用户名.github.io</code>。HTTPS 证书 GitHub 会自动签发。个人作业没必要折腾这个。</p>\n<h2 id=\"术语表\">术语表</h2>\n<p><strong>API Key</strong> 一串用于证明&quot;你是你&quot;的密钥，形如 <code>sk-xxxx</code>。所有 API 调用都要带它，费用记在对应账户上。等同密码。</p>\n<p><strong>Token</strong> 这里有两个含义，容易混：一是 API Key 那串字符；二是模型计费单位，中文一个汉字约 1–2 个 token。看到&quot;上下文 128K&quot;说的是能一次处理的 token 数。</p>\n<p><strong>Responses API</strong> OpenAI 定义的一种接口协议，支持多轮、工具调用、结构化输出。Codex 用它和模型通信，DeepSeek 原生支持，所以能直接对接。</p>\n<p><strong>Provider（模型提供方）</strong> 在 Codex 配置里指&quot;模型从哪来&quot;。<code>[model_providers.deepseek]</code> 就是声明一个叫 deepseek 的提供方，指定它的地址和协议。</p>\n<p><strong>Wire API</strong> 传输协议的具体形态。Codex 只认 <code>&quot;responses&quot;</code>，填别的会连不上。</p>\n<p><strong>PAT（Personal Access Token）</strong> GitHub 的个人访问令牌，<code>ghp_</code> 开头。用来代替密码做 git 认证。可以设置权限范围和过期时间。</p>\n<p><strong>SSH Key</strong> 一对公私钥。公钥交给 GitHub，私钥留在本地，push 时自动验证。比 PAT 更方便，一次配置长期有效。</p>\n<p><strong>Remote（远程仓库）</strong> 托管在服务器上的仓库副本，默认叫 <code>origin</code>。<code>git push</code> 就是往它推。</p>\n<p><strong>Branch（分支）</strong> 同一条时间线上的并行版本。<code>main</code> 是主分支，改动可以开新分支做，做完合并。</p>\n<p><strong>Commit（提交）</strong> 一次快照，记录&quot;这一刻所有文件的状态&quot;和一段说明。有哈希值，可以随时回到任意一次提交。</p>\n<p><strong>Staging Area（暂存区）</strong> <code>git add</code> 之后的中间区域。可以先挑部分改动提交，不用一次性全提交。</p>\n<p><strong>GitHub Pages</strong> GitHub 提供的静态网站托管服务，直接从仓库读文件发布成网页。免费，Public 仓库即可。</p>\n<p><strong>静态站点</strong> 只有 HTML/CSS/JS 和资源文件，不需要服务端渲染。任何静态托管都能放，包括 Pages、Vercel、Netlify。</p>\n<p><strong>相对路径 vs 绝对路径</strong> <code>css/style.css</code> 是相对路径（从当前位置找），<code>/css/style.css</code> 是绝对路径（从域名根找）。部署到子路径时，绝对路径会失效。</p>\n<h2 id=\"最后-我的三条经验\">最后：我的三条经验</h2>\n<p><strong>配置类问题，先找官方文档。</strong> DeepSeek 的 Codex 接入文档写得很清楚，比任何二手的博客都准。二手教程经常是旧版本的，字段名早就变了。</p>\n<p><strong>报错信息直接复制去搜。</strong> 英文报错原样搜，命中率高得多。中文翻译过的报错反而搜不到。</p>\n<p><strong>每完成一个阶段就提交一次、部署一次。</strong> 不要等全做完再部署。早部署早发现问题——很多本地正常、线上崩的问题，越早暴露越容易定位。</p>",
      "headings": [
        {
          "id": "关于-api-与计费",
          "text": "关于 API 与计费",
          "level": 2
        },
        {
          "id": "关于-codex-配置",
          "text": "关于 Codex 配置",
          "level": 2
        },
        {
          "id": "关于部署",
          "text": "关于部署",
          "level": 2
        },
        {
          "id": "术语表",
          "text": "术语表",
          "level": 2
        },
        {
          "id": "最后-我的三条经验",
          "text": "最后：我的三条经验",
          "level": 2
        }
      ]
    }
  ]
};
