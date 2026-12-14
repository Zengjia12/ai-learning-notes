/* 由 build.mjs 自动生成，请勿直接编辑。源文件在 content/*.md */
window.NOTES_DATA = {
  "generatedAt": "2026-12-14",
  "chapters": [
    {
      "key": "00-roadmap",
      "shortTitle": "开始之前",
      "title": "开始之前",
      "excerpt": "这是我自己走完一遍流程之后整理下来的东西。目标很简单：让 DeepSeek 接管代码编辑器，写一个能跑的页面，最后挂到网上有个能打开的链接。",
      "minutes": 2,
      "html": "<h1 id=\"开始之前\">开始之前</h1>\n<p>这是我自己走完一遍流程之后整理下来的东西。目标很简单：让 DeepSeek 接管代码编辑器，写一个能跑的页面，最后挂到网上有个能打开的链接。</p>\n<p>内容不复杂，但顺序不能乱。环境没配好就去配 Codex，配完发现 <code>codex</code> 命令根本不存在；代码在本地还是白屏就推 GitHub，打开还是白屏，又得回头重做。一步一步来，每步确认没问题再往下走。</p>\n<h2 id=\"顺序\">顺序</h2>\n<ol><li>装 Node、Git、VS Code，确认命令能跑</li><li>把 DeepSeek 配进 Codex，让它能读写你的代码</li><li>建一个项目文件夹，写出一个能打开的页面</li><li>边写边让 AI 帮忙改</li><li>推到 GitHub，开 Pages，拿到链接</li></ol>\n<p>第 2 步和第 5 步最容易卡，篇幅也最长。前面两步纯粹是体力活，照着敲就行。</p>\n<h2 id=\"开始之前得有\">开始之前得有</h2>\n<p>一台能装软件的电脑，Windows 或 macOS 都行；一个 DeepSeek 账号，账户里得有余额，没有余额接口直接返回 402；一个 GitHub 账号，记住用户名和注册邮箱；还有一个专门放代码的目录。</p>\n<h2 id=\"目录别用中文\">目录别用中文</h2>\n<p>这件事提前说，因为踩了不好查。</p>\n<p>代码目录别用中文，也别带空格。<code>D:\\我的项目\\第一个网页</code> 看起来没什么问题，但命令行工具、Node 的一些包、Git 的钩子在处理中文路径时会出现各种奇怪的错误，而且报错信息里完全不会提是路径的锅，你会怀疑是代码写错了。</p>\n<p>统一在 <code>D:\\code\\</code> 下面开子目录，全英文。省心。</p>",
      "headings": [
        {
          "id": "顺序",
          "text": "顺序",
          "level": 2
        },
        {
          "id": "开始之前得有",
          "text": "开始之前得有",
          "level": 2
        },
        {
          "id": "目录别用中文",
          "text": "目录别用中文",
          "level": 2
        }
      ]
    },
    {
      "key": "01-env",
      "shortTitle": "环境准备",
      "title": "环境准备",
      "excerpt": "需要四样东西：Node.js、Git、VS Code、一个终端。Python 等真要用的时候再装，前面用不上。",
      "minutes": 4,
      "html": "<h1 id=\"环境准备\">环境准备</h1>\n<p>需要四样东西：Node.js、Git、VS Code、一个终端。Python 等真要用的时候再装，前面用不上。</p>\n<h2 id=\"node-js\">Node.js</h2>\n<p>去 nodejs.org 下 LTS 版本。安装过程里有个&quot;Add to PATH&quot;的勾，默认是勾上的，别手滑取消。取消了之后所有命令都会提示找不到 node，而且你多半会以为是安装没成功，重装一遍还是这样。</p>\n<p>装完开一个新的终端窗口再验证。已经开着的窗口读的还是旧的环境变量，敲进去只会得到 command not found。</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">node -v\nnpm -v</code></pre>\n</div>\n<p>版本号第一位到 18 以上就够，不用追最新。</p>\n<h2 id=\"git\">Git</h2>\n<p>git-scm.com 下载，一路默认选项。</p>\n<p>装完先配身份。这步不配，后面第一次提交就会失败，提示 <code>Please tell me who you are</code>：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git config --global user.name &quot;你的名字&quot;\ngit config --global user.email &quot;你的邮箱@example.com&quot;</code></pre>\n</div>\n<p>邮箱最好用 GitHub 注册那个。用别的也能提交，只是在 GitHub 上看作者是灰的，不计入贡献记录。</p>\n<p>顺手把换行符处理一下：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git config --global core.autocrlf true</code></pre>\n</div>\n<p>不配这个，Windows 和 Mac 之间来回改同一个文件时，整个文件都会显示成已修改，diff 里全是红绿一片，根本看不出你实际改了什么。</p>\n<p>配完看一眼：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git config --global --list</code></pre>\n</div>\n<h2 id=\"vs-code\">VS Code</h2>\n<p>官网下载安装。装完可以补几个扩展，不是必须，但用起来顺手很多：</p>\n<ul><li>Chinese (Simplified)：界面汉化</li><li>Codex 或 Copilot：AI 补全和对话</li><li>GitLens：在编辑器里直接看每行代码是谁改的</li><li>Live Server：右键起本地服务器，改代码自动刷新</li><li>Prettier：保存时自动格式化</li></ul>\n<p>Prettier 装完去设置里搜 <code>format on save</code>，勾上。缩进不一致的 diff 大部分是这么来的。</p>\n<h2 id=\"终端\">终端</h2>\n<p>Windows 上 Git 装完就有 Git Bash，用起来和 macOS 的终端比较接近。PowerShell 也能用，但语法不一样，复制粘贴别人的命令时容易出错：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\"># Git Bash / macOS / Linux\nls -la\necho $HOME</code></pre>\n</div>\n<div class=\"code-block\" data-lang=\"powershell\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-powershell\"># PowerShell\nGet-ChildItem\n$env:USERPROFILE</code></pre>\n</div>\n<p>这份笔记里的命令默认用第一种写法。用 PowerShell 遇到不认识的命令，换成 Git Bash 试一下。</p>\n<h2 id=\"目录放哪\">目录放哪</h2>\n<p>在磁盘上建一个固定目录放代码：</p>\n<div class=\"code-block\" data-lang=\"text\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">D:\\code\\\n  ├─ homework-01\\\n  ├─ playground\\\n  └─ ...</code></pre>\n</div>\n<p>别放桌面，也别放&quot;下载&quot;文件夹，更别放 OneDrive 或坚果云这类同步盘。同步盘会在 Git 写入时锁住文件，报 <code>index.lock</code> 已存在的错误，这个错误还特别难排查。</p>\n<h2 id=\"我这里踩过的\">我这里踩过的</h2>\n<p><code>node</code> 提示不是内部或外部命令，八成是安装时没勾 Add to PATH。</p>\n<p><code>git commit</code> 提示不知道你是谁，是没配 <code>user.name</code> 和 <code>user.email</code>。</p>\n<p>终端里中文变成乱码，是 Windows 的编码问题，执行 <code>chcp 65001</code> 切到 UTF-8 就好。</p>",
      "headings": [
        {
          "id": "node-js",
          "text": "Node.js",
          "level": 2
        },
        {
          "id": "git",
          "text": "Git",
          "level": 2
        },
        {
          "id": "vs-code",
          "text": "VS Code",
          "level": 2
        },
        {
          "id": "终端",
          "text": "终端",
          "level": 2
        },
        {
          "id": "目录放哪",
          "text": "目录放哪",
          "level": 2
        },
        {
          "id": "我这里踩过的",
          "text": "我这里踩过的",
          "level": 2
        }
      ]
    },
    {
      "key": "02-deepseek-codex",
      "shortTitle": "DeepSeek 配进 Codex",
      "title": "把 DeepSeek 配进 Codex",
      "excerpt": "Codex 是 OpenAI 的编程助手，CLI、桌面端、VS Code 扩展三个客户端读的是同一份配置：~/.codex/config.toml。它通过 Responses AP",
      "minutes": 9,
      "html": "<h1 id=\"把-deepseek-配进-codex\">把 DeepSeek 配进 Codex</h1>\n<p>Codex 是 OpenAI 的编程助手，CLI、桌面端、VS Code 扩展三个客户端读的是同一份配置：<code>~/.codex/config.toml</code>。它通过 Responses API 和模型通信，DeepSeek 原生支持这个协议，所以把提供方指过去就能用，按 <code>sk-</code> 开头的 Key 计费。</p>\n<p>配好之后等于用 DeepSeek 的价格，用上 Codex 这个 agent 的读写文件和执行命令的能力。</p>\n<h2 id=\"先拿-api-key\">先拿 API Key</h2>\n<p>打开 platform.deepseek.com，注册登录，在 API Keys 页面点创建。</p>\n<p>这个 Key 弹窗关掉就再也看不到，只能重新生成。先在记事本里存一份。它等同于账户密码，不要写进代码，更不要提交到仓库。</p>\n<p>账户里得有余额，否则调用会返回 402。</p>\n<h2 id=\"装-codex\">装 Codex</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">npm install -g @openai/codex\ncodex --version</code></pre>\n</div>\n<p>要 0.164 或更高，低版本不认新版的独立搜索配置。</p>\n<p>然后随便找个目录跑一次 <code>codex</code>，让它把 <code>~/.codex</code> 目录生成出来。Windows 上就是 <code>C:\\Users\\你的用户名\\.codex\\</code>。</p>\n<h2 id=\"方式一-一键脚本\">方式一：一键脚本</h2>\n<p>官方给了脚本，会自动备份旧配置、写模型目录、改 config.toml。</p>\n<p>Windows 在 PowerShell 里：</p>\n<div class=\"code-block\" data-lang=\"powershell\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-powershell\">irm https://cdn.deepseek.com/api-docs/codex-deepseek-setup-en.ps1 | iex</code></pre>\n</div>\n<p>macOS 或 Linux：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">bash &lt;(curl -fsSL https://cdn.deepseek.com/api-docs/codex-deepseek-setup-en.sh)</code></pre>\n</div>\n<p>跑起来是个菜单：</p>\n<ul><li>选 1，用 <code>deepseek-flash</code>，快一些，支持图片输入</li><li>选 2，用 <code>deepseek-v4-pro</code>，想得更深，适合复杂重构</li><li>选 9，恢复成官方配置，把 DeepSeek 的设置全撤掉</li></ul>\n<p>第一次运行会让你输入 API Key。脚本做的事是：把现有 <code>config.toml</code> 备份到 <code>~/.codex/backup-deepseek/</code>，写 <code>models.json</code>，改 <code>config.toml</code>，做完整性检查，通过了才替换。原有的 MCP 配置和项目信任列表会保留。</p>\n<p>配坏了不用慌，选 9，或者直接从备份目录把文件拷回来。</p>\n<h2 id=\"方式二-手动改\">方式二：手动改</h2>\n<p>想搞清楚每个字段在干什么，就手动配，要写两个文件。</p>\n<p>第一个是 <code>~/.codex/models.json</code>，告诉 Codex 这个模型长什么样。关键在 <code>input_modalities</code> 里带 <code>image</code>，Codex 才知道它能看图。完整内容比较长，从官方文档复制最稳，结构大致是：</p>\n<div class=\"code-block\" data-lang=\"json\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-json\">{\n  &quot;models&quot;: [\n    {\n      &quot;id&quot;: &quot;deepseek-flash&quot;,\n      &quot;display_name&quot;: &quot;DeepSeek Flash&quot;,\n      &quot;context_window&quot;: 128000,\n      &quot;input_modalities&quot;: [&quot;text&quot;, &quot;image&quot;],\n      &quot;supported_reasoning_efforts&quot;: [&quot;low&quot;, &quot;medium&quot;, &quot;high&quot;]\n    }\n  ]\n}</code></pre>\n</div>\n<p>第二个是 <code>~/.codex/config.toml</code>：</p>\n<div class=\"code-block\" data-lang=\"toml\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-toml\">model = &quot;deepseek-flash&quot;\nmodel_provider = &quot;deepseek&quot;\npreferred_auth_method = &quot;apikey&quot;\nforced_login_method = &quot;api&quot;\nmodel_reasoning_effort = &quot;high&quot;\nshow_raw_agent_reasoning = true\nsuppress_unstable_features_warning = true\nmodel_catalog_json = &quot;~/.codex/models.json&quot;\n\n[features]\nstandalone_web_search = true\n\n[model_providers.deepseek]\nname = &quot;deepseek&quot;\nbase_url = &quot;https://api.deepseek.com/&quot;\nwire_api = &quot;responses&quot;\nexperimental_bearer_token = &quot;sk-你的APIKey&quot;\nsupports_standalone_web_search = true\n\n[desktop]\nenabled-reasoning-efforts = [&quot;low&quot;, &quot;medium&quot;, &quot;high&quot;, &quot;xhigh&quot;, &quot;ultra&quot;, &quot;max&quot;]</code></pre>\n</div>\n<p>字段是这么回事：</p>\n<div class=\"table-wrap\"><table><thead><tr><th>字段</th><th>作用</th></tr></thead><tbody><tr><td><code>model</code></td><td>默认模型，必须是 models.json 里声明过的 id</td></tr><tr><td><code>model_provider</code></td><td>对应下面 <code>[model_providers.xxx]</code> 的名字</td></tr><tr><td><code>preferred_auth_method</code>、<code>forced_login_method</code></td><td>用 API Key 认证，跳过 ChatGPT 账号登录</td></tr><tr><td><code>model_reasoning_effort</code></td><td>推理档位，越高越慢也越贵</td></tr><tr><td><code>show_raw_agent_reasoning</code></td><td>显示思考过程，CLI 里按 <code>Ctrl + T</code> 看</td></tr><tr><td><code>suppress_unstable_features_warning</code></td><td>关掉&quot;启用了不稳定功能&quot;的黄字警告</td></tr><tr><td><code>model_catalog_json</code></td><td>模型元数据文件的位置</td></tr><tr><td><code>base_url</code></td><td>DeepSeek 的接口地址，注意结尾有斜杠</td></tr><tr><td><code>wire_api</code></td><td>通信协议，必须是 <code>responses</code></td></tr><tr><td><code>experimental_bearer_token</code></td><td>你的 Key</td></tr></tbody></table></div>\n<p>有两个地方特别容易写错。</p>\n<p>一是 <code>suppress_unstable_features_warning</code> 的位置。它必须写在顶层，也就是第一个 <code>[section]</code> 之前。写到 <code>[features]</code> 下面会被当成 features 的子项，启动直接报错。TOML 的规则是：一旦出现了 <code>[section]</code>，后面的裸键值全都属于那个 section。</p>\n<p>二是 <code>base_url</code> 结尾的斜杠。写 <code>https://api.deepseek.com</code> 有时候能跑，标准写法是带 <code>/</code>，遇到 404 先看这里。</p>\n<p>另外如果你原来的配置里有顶层的 <code>web_search</code>，要删掉，不然会和脚本写入的 <code>[features]</code> 打架。</p>\n<h2 id=\"验证一下\">验证一下</h2>\n<p>进任意项目目录，跑起来：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">cd /path/to/your-project\ncodex</code></pre>\n</div>\n<p>看启动 banner 上显示的模型名是不是 <code>deepseek-flash</code>。还是 GPT 的名字就说明没生效，通常是文件放错了位置（放到了项目目录而不是用户主目录），或者 TOML 语法有错。</p>\n<p>然后让它读个文件试试，用中文问：</p>\n<div class=\"code-block\" data-lang=\"text\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">看看当前目录下有哪些文件，说说这个项目是干什么的</code></pre>\n</div>\n<p>能正常读文件、能回答，就成了。</p>\n<p>想单独确认 Key 和网络通不通，用 curl 直接打接口：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">curl https://api.deepseek.com/chat/completions \\\n  -H &quot;Content-Type: application/json&quot; \\\n  -H &quot;Authorization: Bearer sk-你的APIKey&quot; \\\n  -d '{\n    &quot;model&quot;: &quot;deepseek-chat&quot;,\n    &quot;messages&quot;: [{&quot;role&quot;: &quot;user&quot;, &quot;content&quot;: &quot;一句话打个招呼&quot;}]\n  }'</code></pre>\n</div>\n<p>返回里有 <code>choices</code> 就是通的。401 是 Key 不对，402 是余额没了，404 是模型名或地址写错了。</p>\n<h2 id=\"三个客户端都能用\">三个客户端都能用</h2>\n<p>配一次就够了。Codex CLI 在终端里敲 <code>codex</code>；ChatGPT 桌面端的模型选择器里会显示你配的模型，或者显示 Custom；VS Code 装上 Codex 扩展也能直接用。</p>\n<h2 id=\"会话历史-不见了-是正常现象\">会话历史&quot;不见了&quot;是正常现象</h2>\n<p>切了提供方之后，发现以前的对话都没了，别急，没删。</p>\n<p>Codex 按登录方式把会话分组存放，官方订阅的会话和第三方 API 的会话是分开的，只显示当前配置对应的那一组。选脚本第 9 项恢复原配置，旧会话就回来了。</p>\n<h2 id=\"我遇到过的报错\">我遇到过的报错</h2>\n<p>TOML 解析报 <code>unexpected key</code>，基本是把 <code>[features]</code> 写在了顶层字段中间。</p>\n<p>401，Key 前后混进了空格或引号，<code>experimental_bearer_token</code> 的引号里只要 Key 本身，不要写成 <code>&quot;&quot;sk-xxx&quot;&quot;</code>。</p>\n<p>能连上但一直转圈，<code>model_reasoning_effort = &quot;high&quot;</code> 下本来就想得久。先改成 <code>low</code> 确认通路，再调回来。</p>\n<p>公司网络连不上 api.deepseek.com，这是网络问题，不是配置问题，得换网络或者走代理。</p>",
      "headings": [
        {
          "id": "先拿-api-key",
          "text": "先拿 API Key",
          "level": 2
        },
        {
          "id": "装-codex",
          "text": "装 Codex",
          "level": 2
        },
        {
          "id": "方式一-一键脚本",
          "text": "方式一：一键脚本",
          "level": 2
        },
        {
          "id": "方式二-手动改",
          "text": "方式二：手动改",
          "level": 2
        },
        {
          "id": "验证一下",
          "text": "验证一下",
          "level": 2
        },
        {
          "id": "三个客户端都能用",
          "text": "三个客户端都能用",
          "level": 2
        },
        {
          "id": "会话历史-不见了-是正常现象",
          "text": "会话历史\"不见了\"是正常现象",
          "level": 2
        },
        {
          "id": "我遇到过的报错",
          "text": "我遇到过的报错",
          "level": 2
        }
      ]
    },
    {
      "key": "03-create-project",
      "shortTitle": "建一个项目",
      "title": "建一个项目",
      "excerpt": "这里的\"项目\"没那么玄，就是三样东西凑齐：一个文件夹、一个能打开的页面、一个 Git 仓库。有了这三样就能改、能提交、能部署。",
      "minutes": 6,
      "html": "<h1 id=\"建一个项目\">建一个项目</h1>\n<p>这里的&quot;项目&quot;没那么玄，就是三样东西凑齐：一个文件夹、一个能打开的页面、一个 Git 仓库。有了这三样就能改、能提交、能部署。</p>\n<p>我拿一个纯静态的页面举例，就是 HTML 加 CSS 加一点 JS，不需要构建工具，双击能开，部署也最简单。</p>\n<h2 id=\"建文件夹\">建文件夹</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">mkdir -p D:/code/my-first-project\ncd D:/code/my-first-project</code></pre>\n</div>\n<p>也可以直接在资源管理器里新建，然后用 VS Code 打开这个文件夹。推荐后一种，因为接下来所有命令都能在编辑器内置的终端里敲，`<code> Ctrl + </code> `` 调出来，不用来回切窗口。</p>\n<h2 id=\"目录长什么样\">目录长什么样</h2>\n<div class=\"code-block\" data-lang=\"text\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">my-first-project/\n├─ index.html\n├─ css/\n│  └─ style.css\n├─ js/\n│  └─ main.js\n├─ assets/\n│  └─ images/\n├─ .gitignore\n└─ README.md</code></pre>\n</div>\n<p><code>index.html</code> 这个名字是约定。浏览器打开文件夹、服务器托管、GitHub Pages 找入口，都是找这个名字。叫 <code>home.html</code> 的话，访问根路径直接 404。</p>\n<h2 id=\"三个文件\">三个文件</h2>\n<p><code>index.html</code>：</p>\n<div class=\"code-block\" data-lang=\"html\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-html\">&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;zh-CN&quot;&gt;\n&lt;head&gt;\n  &lt;meta charset=&quot;UTF-8&quot;&gt;\n  &lt;meta name=&quot;viewport&quot; content=&quot;width=device-width, initial-scale=1.0&quot;&gt;\n  &lt;title&gt;我的第一个项目&lt;/title&gt;\n  &lt;link rel=&quot;stylesheet&quot; href=&quot;css/style.css&quot;&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;h1&gt;Hello, World&lt;/h1&gt;\n  &lt;p&gt;这是我用 AI 辅助写的第一个页面。&lt;/p&gt;\n  &lt;button id=&quot;btn&quot;&gt;点我&lt;/button&gt;\n  &lt;p id=&quot;out&quot;&gt;&lt;/p&gt;\n  &lt;script src=&quot;js/main.js&quot;&gt;&lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>\n</div>\n<p><code>css/style.css</code>：</p>\n<div class=\"code-block\" data-lang=\"css\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-css\">body {\n  font-family: system-ui, -apple-system, &quot;Microsoft YaHei&quot;, sans-serif;\n  max-width: 720px;\n  margin: 80px auto;\n  padding: 0 20px;\n  line-height: 1.8;\n  color: #1f2430;\n}\nbutton {\n  padding: 8px 20px;\n  border: 1px solid #d0d5e0;\n  border-radius: 8px;\n  background: #fff;\n  cursor: pointer;\n}</code></pre>\n</div>\n<p><code>js/main.js</code>：</p>\n<div class=\"code-block\" data-lang=\"javascript\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-javascript\">const btn = document.getElementById('btn');\nconst out = document.getElementById('out');\n\nbtn.addEventListener('click', () =&gt; {\n  out.textContent = '按钮被点击了，时间是 ' + new Date().toLocaleTimeString();\n});</code></pre>\n</div>\n<p>分工很清楚：HTML 管结构，CSS 管长相，JS 管交互。别把样式和脚本全堆进 HTML，读起来痛苦，改起来也痛苦。</p>\n<h2 id=\"路径要写相对路径\">路径要写相对路径</h2>\n<p>注意 <code>&lt;link href=&quot;css/style.css&quot;&gt;</code> 这里没有开头的斜杠。</p>\n<p><code>css/style.css</code> 和 <code>./css/style.css</code> 都行，但 <code>/css/style.css</code> 不行。前面加斜杠是绝对路径，从域名根目录开始找。部署到 GitHub Pages 之后，站点在 <code>/仓库名/</code> 这个子路径下面，绝对路径会指到域名根，样式直接消失。这是部署完发现&quot;页面变成纯文本&quot;最常见的原因。</p>\n<h2 id=\"本地怎么看\">本地怎么看</h2>\n<p>三个办法，从省事到规范：</p>\n<ol><li>直接双击 <code>index.html</code>。能看，但如果页面要读本地 JSON，浏览器会因为跨域策略拦下来。</li><li>VS Code 装 Live Server，右键选 Open with Live Server，改完自动刷新。</li><li>命令行起一个：</li></ol>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">npx serve .\n# 或者\npython -m http.server 8000</code></pre>\n</div>\n<p>然后浏览器打开 <code>http://localhost:8000</code>。</p>\n<h2 id=\"变成-git-仓库\">变成 Git 仓库</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git init</code></pre>\n</div>\n<p>当前目录会多一个隐藏的 <code>.git</code> 文件夹，项目从此归 Git 管。但这时候还没有任何提交，<code>git status</code> 里全是红色的未跟踪文件。</p>\n<p>先写 <code>.gitignore</code>，把不该进仓库的东西挡在外面：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">node_modules/\ndist/\n.DS_Store\nThumbs.db\n.env\n*.log</code></pre>\n</div>\n<p><code>.env</code> 这一条必须有。哪天你把 Key 写进了 <code>.env</code> 或者前端 JS 里，一提交一推送，等于把密码贴到公告板。GitHub 上有爬虫专门扫 <code>sk-</code> 开头的字符串，几分钟内额度就可能被刷光。</p>\n<p>原则很简单：前端代码里不放任何密钥，需要调接口就走自己的后端中转。</p>\n<p>然后做第一次提交：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git add .\ngit commit -m &quot;feat: 初始化项目，完成基础页面&quot;</code></pre>\n</div>\n<p>看一眼：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git log --oneline\ngit status</code></pre>\n</div>\n<p>有一条提交记录、工作区干净，就成了。</p>\n<h2 id=\"提交信息别乱写\">提交信息别乱写</h2>\n<p><code>git commit -m &quot;改了一下&quot;</code> 这种，过两周回头看历史完全不知道改了什么。加个前缀会清楚很多：</p>\n<ul><li><code>feat:</code> 新增功能</li><li><code>fix:</code> 修 bug</li><li><code>docs:</code> 改文档</li><li><code>style:</code> 只改格式不动逻辑</li><li><code>refactor:</code> 重构</li><li><code>chore:</code> 杂项，配置和依赖之类</li></ul>\n<p>用不用这个规范都行，但至少写清楚&quot;改了什么、为什么改&quot;。</p>",
      "headings": [
        {
          "id": "建文件夹",
          "text": "建文件夹",
          "level": 2
        },
        {
          "id": "目录长什么样",
          "text": "目录长什么样",
          "level": 2
        },
        {
          "id": "三个文件",
          "text": "三个文件",
          "level": 2
        },
        {
          "id": "路径要写相对路径",
          "text": "路径要写相对路径",
          "level": 2
        },
        {
          "id": "本地怎么看",
          "text": "本地怎么看",
          "level": 2
        },
        {
          "id": "变成-git-仓库",
          "text": "变成 Git 仓库",
          "level": 2
        },
        {
          "id": "提交信息别乱写",
          "text": "提交信息别乱写",
          "level": 2
        }
      ]
    },
    {
      "key": "04-ai-pairing",
      "shortTitle": "让 AI 帮改代码",
      "title": "让 AI 帮你改代码",
      "excerpt": "配好 Codex 之后最容易犯的错，是把它当搜索引擎用。丢一句\"帮我写个网站\"，拿回来一堆跑不起来的代码，然后就不知道该说什么了。",
      "minutes": 4,
      "html": "<h1 id=\"让-ai-帮你改代码\">让 AI 帮你改代码</h1>\n<p>配好 Codex 之后最容易犯的错，是把它当搜索引擎用。丢一句&quot;帮我写个网站&quot;，拿回来一堆跑不起来的代码，然后就不知道该说什么了。</p>\n<p>它不读心。你给的信息量决定了要返工几次。</p>\n<h2 id=\"把话说完整\">把话说完整</h2>\n<p>我后来固定用这个顺序：先说背景，再说要做什么，然后说限制，最后说怎么算做完。</p>\n<div class=\"code-block\" data-lang=\"text\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">背景：我在做一个纯静态的课程笔记网站，技术栈是原生 HTML/CSS/JS，\n      没有构建工具，要能直接部署到 GitHub Pages。\n目标：给页面加一个左侧目录导航，点击跳转到对应章节，滚动时高亮当前章节。\n约束：不要引入任何第三方库，不要用框架，代码写在一个 app.js 里。\n验收：桌面端侧边栏固定，移动端（宽度 &lt; 768px）变成顶部可横向滑动的标签栏。</code></pre>\n</div>\n<p>和只说&quot;加个导航&quot;比起来，这样它不用猜技术栈、不用猜能不能装依赖、不用猜移动端怎么处理。一轮说清，省掉三轮来回。</p>\n<h2 id=\"告诉它读哪些文件\">告诉它读哪些文件</h2>\n<p>Codex 能读你的项目，但你得指名道姓。</p>\n<div class=\"code-block\" data-lang=\"text\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">先读 index.html 和 css/style.css 了解现有结构，\n然后在 js/main.js 里新增章节高亮逻辑，不要改动已有代码。</code></pre>\n</div>\n<p>几句话特别管用：</p>\n<ul><li>&quot;先读 X 文件&quot; —— 限定范围，少瞎编</li><li>&quot;不要改动已有代码，只新增&quot; —— 防止它顺手重构把功能搞坏</li><li>&quot;只给我 diff，不要重写整个文件&quot; —— 文件大的时候好审查</li><li>&quot;先列方案，别写代码&quot; —— 复杂需求先对齐思路</li></ul>\n<h2 id=\"每次只改一件事\">每次只改一件事</h2>\n<p>AI 说&quot;已完成&quot;不等于能跑。改完就在浏览器刷新看一眼，F12 看控制台有没有红字。确认没问题，再让它改下一个地方。</p>\n<p>一次让它改五处，出了 bug 你根本定位不到是哪处引起的。</p>\n<h2 id=\"能跑就提交\">能跑就提交</h2>\n<p>这个习惯在 AI 时代特别值钱：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git add .\ngit commit -m &quot;feat: 添加章节导航和高亮&quot;</code></pre>\n</div>\n<p>AI 很容易把能跑的代码改坏。有提交，一条 <code>git checkout .</code> 就退回上一个好状态。没提交，只能对着屏幕后悔。</p>\n<h2 id=\"看不懂的代码要问\">看不懂的代码要问</h2>\n<div class=\"code-block\" data-lang=\"text\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">这段里的 IntersectionObserver 是干什么的？\n为什么用 rootMargin 而不是直接判断 scrollTop？</code></pre>\n</div>\n<p>不理解的代码不要留着。回头有人问你&quot;这行什么意思&quot;答不上来，比功能没做完还尴尬。</p>\n<h2 id=\"它容易出的几种错\">它容易出的几种错</h2>\n<p>编造 API 是最常见的。报 <code>xxx is not a function</code> 的时候，先去查官方文档确认这个函数真的存在，而不是继续让它&quot;修一下&quot;——它会接着编。</p>\n<p>过度设计也常见。你说加个按钮，它给你整一套状态管理。直接说&quot;用最简单的方式实现，不要抽象&quot;。</p>\n<p>还有改坏别的功能。改 A 把 B 弄崩了，是范围没限定，下次明确说&quot;只改 X 函数内部&quot;。</p>\n<p>对话拉长之后它会忘记前面的约定。开新会话时把关键约定重新贴一遍，或者干脆写进项目根目录的 <code>AGENTS.md</code>，Codex 每次自动读。</p>\n<h2 id=\"agents-md-写什么\">AGENTS.md 写什么</h2>\n<p>在项目根目录放一个，把规矩写清楚，后面就不用反复解释：</p>\n<div class=\"code-block\" data-lang=\"markdown\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-markdown\"># 项目约定\n\n- 纯静态项目，不使用任何构建工具和第三方库\n- 所有样式写在 css/style.css，不使用内联 style\n- 所有交互写在 js/main.js，使用原生 DOM API\n- 中文注释，函数上方写明用途\n- 不生成示例数据，不写 console.log 调试语句</code></pre>\n</div>\n<p>比每次在对话里重复一遍有效得多。</p>",
      "headings": [
        {
          "id": "把话说完整",
          "text": "把话说完整",
          "level": 2
        },
        {
          "id": "告诉它读哪些文件",
          "text": "告诉它读哪些文件",
          "level": 2
        },
        {
          "id": "每次只改一件事",
          "text": "每次只改一件事",
          "level": 2
        },
        {
          "id": "能跑就提交",
          "text": "能跑就提交",
          "level": 2
        },
        {
          "id": "看不懂的代码要问",
          "text": "看不懂的代码要问",
          "level": 2
        },
        {
          "id": "它容易出的几种错",
          "text": "它容易出的几种错",
          "level": 2
        },
        {
          "id": "agents-md-写什么",
          "text": "AGENTS.md 写什么",
          "level": 2
        }
      ]
    },
    {
      "key": "05-deploy-github",
      "shortTitle": "推到 GitHub",
      "title": "把项目推到 GitHub",
      "excerpt": "部署有两层意思：代码能在 GitHub 上看到，别人也能通过网址打开。GitHub Pages 让这两件事一次做完，还免费。",
      "minutes": 9,
      "html": "<h1 id=\"把项目推到-github\">把项目推到 GitHub</h1>\n<p>部署有两层意思：代码能在 GitHub 上看到，别人也能通过网址打开。GitHub Pages 让这两件事一次做完，还免费。</p>\n<p>步骤就三步：建仓库、推代码、开 Pages。</p>\n<h2 id=\"先建仓库\">先建仓库</h2>\n<p>登录 GitHub，右上角 <code>+</code>，选 New repository。</p>\n<p>仓库名填 <code>my-first-project</code>，全小写，单词之间用连字符。中文和空格在网址里会被转义成一堆百分号，看着难受。</p>\n<p>下面几个选项要注意：</p>\n<ul><li><strong>Public / Private</strong> 选 Public。Private 仓库要付费计划才能用 Pages。</li><li><strong>Add a README file</strong> 不要勾。</li><li><strong>Add .gitignore</strong> 选 None，本地已经有了。</li></ul>\n<p>不勾 README 的原因：勾了之后 GitHub 会先生成一次提交，你的本地仓库和远程仓库就成了两条没有关系的历史，直接推会被拒绝，提示 <code>fetch first</code>。第一次推代码失败，八成是这个原因。</p>\n<p>如果已经勾了也没关系，后面有处理办法。</p>\n<p>建完页面会显示仓库地址：</p>\n<div class=\"code-block\" data-lang=\"text\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">https://github.com/你的用户名/my-first-project.git</code></pre>\n</div>\n<h2 id=\"关联并推送\">关联并推送</h2>\n<p>在项目目录里，先确认分支名是 <code>main</code>（GitHub 默认用 main，老版本 Git 默认是 master）：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git branch -M main</code></pre>\n</div>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git remote add origin https://github.com/你的用户名/my-first-project.git</code></pre>\n</div>\n<p>看一眼关联对不对：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git remote -v</code></pre>\n</div>\n<p>应该有两行，一行 fetch 一行 push，地址是你的仓库。然后推：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git push -u origin main</code></pre>\n</div>\n<p><code>-u</code> 是记住这次关联，以后直接 <code>git push</code> 就行。</p>\n<h2 id=\"密码不行了-要用-token\">密码不行了，要用 Token</h2>\n<p>2021 年 8 月之后 GitHub 关掉了密码认证。推送时弹窗要账号密码，密码那一栏填的不是登录密码，是 Personal Access Token。</p>\n<p>生成方法：头像 → Settings → 拉到最底 Developer settings → Personal access tokens → Tokens (classic) → Generate new token。</p>\n<p>Note 随便写，Expiration 建议 90 天，权限勾选 <code>repo</code> 这一大项。生成后复制，这串 <code>ghp_</code> 开头的东西只显示一次。</p>\n<p>推送时弹窗，用户名填 GitHub 用户名，密码填这串 Token。</p>\n<p>不想每次输，配个凭据缓存：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\"># Windows\ngit config --global credential.helper manager\n\n# macOS\ngit config --global credential.helper osxkeychain\n\n# Linux，缓存一小时\ngit config --global credential.helper 'cache --timeout=3600'</code></pre>\n</div>\n<p>Token 权限等同于账号，别写进代码，别提交，别发群里。</p>\n<h2 id=\"或者用-ssh\">或者用 SSH</h2>\n<p>嫌 Token 麻烦就配 SSH，一次配好长期有效。</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">ssh-keygen -t ed25519 -C &quot;你的邮箱&quot;</code></pre>\n</div>\n<p>一路回车，passphrase 可以留空。然后看公钥内容：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">cat ~/.ssh/id_ed25519.pub</code></pre>\n</div>\n<p>复制整段，粘到 GitHub → Settings → SSH and GPG keys → New SSH key。</p>\n<p>测一下：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">ssh -T git@github.com</code></pre>\n</div>\n<p>看到 <code>Hi 用户名! You've successfully authenticated</code> 就成了。然后把远程地址换成 SSH 形式：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git remote set-url origin git@github.com:你的用户名/my-first-project.git</code></pre>\n</div>\n<p>之后推送不再要任何验证。</p>\n<h2 id=\"开-pages\">开 Pages</h2>\n<p>代码推上去，仓库里能看到文件了，但还不能用网址访问。要单独开：</p>\n<p>进仓库 → Settings → 左边 Pages → Source 选 <code>Deploy from a branch</code> → Branch 选 <code>main</code>，目录选 <code>/ (root)</code> → Save。</p>\n<p>等一到三分钟，第一次可能要五分钟。页面顶部会出现你的网址：</p>\n<div class=\"code-block\" data-lang=\"text\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">https://你的用户名.github.io/my-first-project/</code></pre>\n</div>\n<p>刷新这个地址，能打开就成了。以后每次推送到 main，Pages 会自动重新构建，一般一分钟内生效。</p>\n<p>首页必须是 <code>index.html</code>，没有这个文件访问根路径就是 404。</p>\n<h2 id=\"页面打开了但没样式\">页面打开了但没样式</h2>\n<p>F12 看 Network，CSS 是 404。</p>\n<p>原因是引用路径写成了绝对路径。Pages 的站点在 <code>/my-first-project/</code> 这个子路径下，<code>/css/style.css</code> 里的斜杠指的是域名根，不是项目根：</p>\n<div class=\"code-block\" data-lang=\"html\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-html\">&lt;!-- 错 --&gt;\n&lt;link rel=&quot;stylesheet&quot; href=&quot;/css/style.css&quot;&gt;\n\n&lt;!-- 对 --&gt;\n&lt;link rel=&quot;stylesheet&quot; href=&quot;css/style.css&quot;&gt;</code></pre>\n</div>\n<p>全部改成相对路径就好了。</p>\n<h2 id=\"以后怎么更新\">以后怎么更新</h2>\n<p>改完代码，三行：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git add .\ngit commit -m &quot;fix: 修正移动端导航遮挡&quot;\ngit push</code></pre>\n</div>\n<p>刷新网页，等一下就能看到。</p>\n<p>想确认状态：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git status          # 哪些文件改了\ngit log --oneline   # 提交历史\ngit diff            # 具体改了什么</code></pre>\n</div>\n<h2 id=\"几种报错\">几种报错</h2>\n<p><strong><code>! [rejected] main -&gt; main (fetch first)</code></strong></p>\n<p>远程有本地没有的提交，一般是建仓库时勾了 README。</p>\n<p>想保留远程内容：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git pull origin main --allow-unrelated-histories\ngit push origin main</code></pre>\n</div>\n<p>如果你确定远程什么都没有、以本地为准：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git push -u origin main --force</code></pre>\n</div>\n<p><code>--force</code> 会覆盖远程，只在确认远程没东西的时候用。</p>\n<p><strong><code>fatal: remote origin already exists</code></strong></p>\n<p>已经关联过了。改地址：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git remote set-url origin 新的仓库地址</code></pre>\n</div>\n<p><strong><code>Support for password authentication was removed</code></strong></p>\n<p>密码栏填了登录密码，改成 Token。</p>\n<p><strong><code>Permission denied (publickey)</code></strong></p>\n<p>SSH 公钥没加到 GitHub，或者密钥没配好。</p>\n<p><strong>Pages 一直 404</strong></p>\n<p>按顺序看：Pages 里 Branch 选了没有、顶部有没有显示 &quot;Your site is live&quot;、文件名是不是 <code>index.html</code>（大小写敏感，<code>Index.html</code> 不算）、仓库是不是 Public、等够五分钟没有、Actions 标签页里有没有构建失败的红色叉。</p>\n<p><strong>提交了不该提交的文件</strong></p>\n<p><code>.env</code> 或 <code>node_modules</code> 已经进仓库了，光加 <code>.gitignore</code> 没用，Git 已经在跟踪它：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git rm -r --cached node_modules\ngit rm --cached .env\ngit commit -m &quot;chore: 移除误提交的文件&quot;\ngit push</code></pre>\n</div>\n<p>如果泄露的是密钥，删了也不够，历史里还留着。先去平台把那个 Key 吊销，然后考虑用 <code>git filter-repo</code> 清理历史。简单点的话，删掉仓库重建。</p>\n<h2 id=\"一次记全\">一次记全</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">cd D:/code/my-first-project\ngit init\ngit branch -M main\ngit add .\ngit commit -m &quot;feat: 初始化项目&quot;\ngit remote add origin https://github.com/用户名/仓库名.git\ngit push -u origin main\n# 然后去 Settings → Pages 开 main 分支\n# 访问 https://用户名.github.io/仓库名/</code></pre>\n</div>",
      "headings": [
        {
          "id": "先建仓库",
          "text": "先建仓库",
          "level": 2
        },
        {
          "id": "关联并推送",
          "text": "关联并推送",
          "level": 2
        },
        {
          "id": "密码不行了-要用-token",
          "text": "密码不行了，要用 Token",
          "level": 2
        },
        {
          "id": "或者用-ssh",
          "text": "或者用 SSH",
          "level": 2
        },
        {
          "id": "开-pages",
          "text": "开 Pages",
          "level": 2
        },
        {
          "id": "页面打开了但没样式",
          "text": "页面打开了但没样式",
          "level": 2
        },
        {
          "id": "以后怎么更新",
          "text": "以后怎么更新",
          "level": 2
        },
        {
          "id": "几种报错",
          "text": "几种报错",
          "level": 2
        },
        {
          "id": "一次记全",
          "text": "一次记全",
          "level": 2
        }
      ]
    },
    {
      "key": "06-git-cheatsheet",
      "shortTitle": "Git 常用命令",
      "title": "Git 常用命令",
      "excerpt": "按场景记比按字母顺序背有用。下面都是\"我想做某件事，敲什么\"。",
      "minutes": 5,
      "html": "<h1 id=\"git-常用命令\">Git 常用命令</h1>\n<p>按场景记比按字母顺序背有用。下面都是&quot;我想做某件事，敲什么&quot;。</p>\n<h2 id=\"每天都用的\">每天都用的</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git status              # 我现在什么状态，迷路了就敲它\ngit add .               # 改动加入暂存区\ngit commit -m &quot;说明&quot;    # 提交\ngit push                # 推到远程\ngit pull                # 拉远程更新</code></pre>\n</div>\n<p><code>git status</code> 是安全词。不知道发生了什么的时候先敲它，它会告诉你哪些文件动了、在哪个分支、有没有冲突。</p>\n<h2 id=\"提交前发现改错了\">提交前发现改错了</h2>\n<p>还没 <code>git add</code>，改动只在工作区：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git restore 文件名\ngit restore .          # 全部丢弃，不可恢复</code></pre>\n</div>\n<p>老写法是 <code>git checkout -- 文件名</code>，还能用，但新版本推荐 restore。</p>\n<p>已经 add 了但还没 commit：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git restore --staged 文件名</code></pre>\n</div>\n<p>只是从暂存区撤出来，改动还在。</p>\n<p>已经 commit 了但还没 push：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git reset --soft HEAD~1     # 撤销提交，改动留在暂存区\ngit reset --mixed HEAD~1    # 撤销提交，改动留在工作区\ngit reset --hard HEAD~1     # 撤销提交并丢弃改动</code></pre>\n</div>\n<p>已经 push 出去了就别 reset，会破坏远程历史。用反向提交：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git revert 提交哈希</code></pre>\n</div>\n<h2 id=\"看看改了什么\">看看改了什么</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git diff                  # 工作区 vs 暂存区\ngit diff --staged         # 暂存区 vs 上次提交\ngit diff HEAD             # 工作区 vs 上次提交\ngit log --oneline -10     # 最近十条\ngit log --oneline --graph # 带分支线\ngit show 提交哈希          # 某次提交的具体改动</code></pre>\n</div>\n<h2 id=\"分支\">分支</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git branch                # 列出本地分支\ngit checkout -b 新分支名   # 建一个并切过去\ngit switch 分支名          # 切换\ngit merge 分支名           # 把某分支合并到当前\ngit branch -d 分支名       # 删除已合并的分支</code></pre>\n</div>\n<p>改大功能之前开个分支是好习惯，改坏了切回 main，不用慌。</p>\n<h2 id=\"远程\">远程</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git remote -v                     # 看地址\ngit remote add origin 地址         # 添加\ngit remote set-url origin 新地址   # 改地址\ngit remote remove origin          # 删除\ngit push -u origin main           # 首次推送并建立跟踪\ngit pull origin main              # 拉取并合并\ngit fetch origin                  # 只拉不合并，更安全</code></pre>\n</div>\n<h2 id=\"文件已经在仓库里-想让它被忽略\">文件已经在仓库里，想让它被忽略</h2>\n<p>加 <code>.gitignore</code> 对已跟踪的文件无效，要先从索引里拿掉：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git rm --cached 文件名\ngit rm -r --cached 目录名\ngit commit -m &quot;chore: 停止跟踪 xxx&quot;</code></pre>\n</div>\n<p>文件本身还在磁盘上，只是 Git 不再管它。</p>\n<h2 id=\"改了文件名大小写没生效\">改了文件名大小写没生效</h2>\n<p>Windows 上 Git 默认忽略大小写变化：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git mv 旧名 新名</code></pre>\n</div>\n<p>或者关掉忽略：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git config core.ignorecase false</code></pre>\n</div>\n<h2 id=\"冲突\">冲突</h2>\n<p><code>git pull</code> 或 <code>merge</code> 之后提示 CONFLICT，文件里会出现这样的标记：</p>\n<div class=\"code-block\" data-lang=\"text\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD\n你的改动\n=======\n别人的改动\n&gt;&gt;&gt;&gt;&gt;&gt;&gt; origin/main</code></pre>\n</div>\n<p>打开文件，手动决定留哪部分，把 <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>、<code>=======</code>、<code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code> 这三行删掉，保存，然后：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git add 冲突文件\ngit commit</code></pre>\n</div>\n<p>不想处理了，退回合并之前：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git merge --abort</code></pre>\n</div>\n<h2 id=\"提交信息写错了-还没-push\">提交信息写错了（还没 push）</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git commit --amend -m &quot;新的说明&quot;</code></pre>\n</div>\n<p>这会改写提交哈希。已经 push 过的话需要 force push，个人仓库无所谓，多人协作要小心。</p>\n<h2 id=\"看某行代码是谁写的\">看某行代码是谁写的</h2>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git blame 文件名</code></pre>\n</div>\n<p>每行前面带提交哈希、作者、时间。排查&quot;这行为什么这么写&quot;的时候很有用。</p>\n<h2 id=\"历史太乱-想推倒重来\">历史太乱，想推倒重来</h2>\n<p>个人项目的粗暴做法：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">rm -rf .git\ngit init\ngit branch -M main\ngit add .\ngit commit -m &quot;feat: 重新初始化&quot;\ngit remote add origin 地址\ngit push -u origin main --force</code></pre>\n</div>\n<p>这会永久丢掉所有历史。只在个人项目、确定不需要回溯的时候用。</p>\n<h2 id=\"四个区域\">四个区域</h2>\n<div class=\"code-block\" data-lang=\"text\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">工作区            暂存区            本地仓库          远程仓库\n(你的文件)  --add--&gt;  (index)  --commit--&gt;  (.git)  --push--&gt;  (GitHub)\n              &lt;--restore--        &lt;--reset--         &lt;--pull--</code></pre>\n</div>\n<p>文件改了在<strong>工作区</strong>，<code>git status</code> 显示红色。<code>git add</code> 之后进<strong>暂存区</strong>，显示绿色。<code>commit</code> 之后进<strong>本地仓库</strong>，有历史记录了。<code>push</code> 之后到<strong>远程</strong>，别人能看见。</p>\n<p>把这四个格子想清楚，上面那些命令就不用背了，无非是在格子之间搬东西。</p>",
      "headings": [
        {
          "id": "每天都用的",
          "text": "每天都用的",
          "level": 2
        },
        {
          "id": "提交前发现改错了",
          "text": "提交前发现改错了",
          "level": 2
        },
        {
          "id": "看看改了什么",
          "text": "看看改了什么",
          "level": 2
        },
        {
          "id": "分支",
          "text": "分支",
          "level": 2
        },
        {
          "id": "远程",
          "text": "远程",
          "level": 2
        },
        {
          "id": "文件已经在仓库里-想让它被忽略",
          "text": "文件已经在仓库里，想让它被忽略",
          "level": 2
        },
        {
          "id": "改了文件名大小写没生效",
          "text": "改了文件名大小写没生效",
          "level": 2
        },
        {
          "id": "冲突",
          "text": "冲突",
          "level": 2
        },
        {
          "id": "提交信息写错了-还没-push",
          "text": "提交信息写错了（还没 push）",
          "level": 2
        },
        {
          "id": "看某行代码是谁写的",
          "text": "看某行代码是谁写的",
          "level": 2
        },
        {
          "id": "历史太乱-想推倒重来",
          "text": "历史太乱，想推倒重来",
          "level": 2
        },
        {
          "id": "四个区域",
          "text": "四个区域",
          "level": 2
        }
      ]
    },
    {
      "key": "07-faq",
      "shortTitle": "零散问题",
      "title": "一些零散问题",
      "excerpt": "这里放那些放在正文里太啰嗦、但又确实会被问到的东西。",
      "minutes": 5,
      "html": "<h1 id=\"一些零散问题\">一些零散问题</h1>\n<p>这里放那些放在正文里太啰嗦、但又确实会被问到的东西。</p>\n<h2 id=\"key-相关\">Key 相关</h2>\n<p><strong>泄露了怎么办</strong></p>\n<p>马上去 platform.deepseek.com 把那个 Key 删掉，重新生成一个。删除立刻生效，旧 Key 当场作废。</p>\n<p>仓库里也要清：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git rm --cached .env\ngit commit -m &quot;chore: 移除密钥&quot;\ngit push</code></pre>\n</div>\n<p>但历史里还有。个人项目最快的办法是删仓库重建。如果已经被刷了额度，联系客服说明情况。</p>\n<p>真正的预防是别让 Key 出现在前端。所有需要密钥的请求，都走自己的后端中转。</p>\n<p><strong>余额不足会怎样</strong></p>\n<p>接口返回 402 Insufficient Balance。在 Codex 里表现为请求失败。</p>\n<p><strong>一个 Key 能给几个应用用</strong></p>\n<p>技术上不限，按用量计费。建议按用途分开建，一个给 Codex，一个给脚本。出问题好排查，泄露了也只影响一个。</p>\n<h2 id=\"codex-相关\">Codex 相关</h2>\n<p><strong>改了 config.toml 没生效</strong></p>\n<p>按这个顺序看：文件是不是在 <code>~/.codex/config.toml</code>（用户主目录，不是项目目录）、TOML 语法有没有错（顶层字段写到 section 后面去了）、改完重启客户端没有、启动 banner 上显示的模型是什么。</p>\n<p><strong>想临时换个模型</strong></p>\n<p>用 profile。在 <code>config.toml</code> 里加一段：</p>\n<div class=\"code-block\" data-lang=\"toml\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-toml\">[profiles.pro]\nmodel = &quot;deepseek-v4-pro&quot;\nmodel_provider = &quot;deepseek&quot;\nmodel_reasoning_effort = &quot;high&quot;</code></pre>\n</div>\n<p>启动时指定：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">codex --profile pro</code></pre>\n</div>\n<p><strong>怎么恢复成官方配置</strong></p>\n<p>跑脚本选第 9 项，或者从 <code>~/.codex/backup-deepseek/</code> 里把备份的 <code>config.toml</code> 拷回去。</p>\n<h2 id=\"部署相关\">部署相关</h2>\n<p><strong>Pages 和普通服务器有什么区别</strong></p>\n<p>Pages 只放静态文件，HTML、CSS、JS、图片。没有后端，不能跑 Python 或 Node 的服务端代码，不能连数据库。</p>\n<p>需要后端就把前端放 Pages，后端另找地方（云函数、Render、Railway 之类）。</p>\n<p><strong>打开是白屏</strong></p>\n<p>先 F12 看 Console。404 说明路径错，SyntaxError 说明代码有语法错。再看 Network 哪个文件没加载成功。检查引用路径是不是以 <code>/</code> 开头的绝对路径。检查文件名大小写，Linux 服务器上 <code>Style.css</code> 和 <code>style.css</code> 是两个文件。</p>\n<p>都排除完，本地起个 http.server 再试一次，排除浏览器缓存。</p>\n<p><strong>每次改动要等一两分钟</strong></p>\n<p>正常。Pages 有构建队列，免费额度下一般一到三分钟。仓库的 Actions 标签页能看构建进度和失败原因。</p>\n<p><strong>能不能用自己的域名</strong></p>\n<p>可以，Settings → Pages → Custom domain 填域名，然后在域名服务商那里加一条 CNAME 指向 <code>用户名.github.io</code>。HTTPS 证书 GitHub 自动签。不过自己看看的话没必要折腾。</p>\n<h2 id=\"术语\">术语</h2>\n<p><strong>API Key</strong> — 证明&quot;你是你&quot;的一串密钥，形如 <code>sk-xxxx</code>。调用接口都要带它，费用记在账户上。等同密码。</p>\n<p><strong>Token</strong> — 两个意思，容易混。一是 API Key 那串字符；二是模型计费单位，中文一个字大概一到两个 token。看到&quot;上下文 128K&quot;，说的是能一次处理多少 token。</p>\n<p><strong>Responses API</strong> — OpenAI 定义的一套接口协议，支持多轮、工具调用、结构化输出。Codex 用它跟模型通信，DeepSeek 原生支持，所以能直接对接。</p>\n<p><strong>Provider</strong> — 模型提供方。配置里的 <code>[model_providers.deepseek]</code> 就是声明一个叫 deepseek 的提供方，给它地址和协议。</p>\n<p><strong>Wire API</strong> — 传输协议的形态。Codex 只认 <code>responses</code>，写别的连不上。</p>\n<p><strong>PAT</strong> — Personal Access Token，GitHub 的个人访问令牌，<code>ghp_</code> 开头。代替密码做 git 认证，可以设权限范围和过期时间。</p>\n<p><strong>SSH Key</strong> — 一对公私钥。公钥交给 GitHub，私钥留本地，推送时自动验证。配一次长期有效。</p>\n<p><strong>Remote</strong> — 远程仓库，托管在服务器上的副本，默认叫 <code>origin</code>。</p>\n<p><strong>Branch</strong> — 分支，同一条时间线上的并行版本。<code>main</code> 是主分支。</p>\n<p><strong>Commit</strong> — 提交，一次快照，记录&quot;这一刻所有文件的状态&quot;和一段说明。有哈希值，随时能回到任意一次。</p>\n<p><strong>Staging Area</strong> — 暂存区，<code>git add</code> 之后的中间地带。可以挑部分改动提交。</p>\n<p><strong>相对路径 / 绝对路径</strong> — <code>css/style.css</code> 从当前位置找，<code>/css/style.css</code> 从域名根找。部署到子路径时绝对路径会失效。</p>",
      "headings": [
        {
          "id": "key-相关",
          "text": "Key 相关",
          "level": 2
        },
        {
          "id": "codex-相关",
          "text": "Codex 相关",
          "level": 2
        },
        {
          "id": "部署相关",
          "text": "部署相关",
          "level": 2
        },
        {
          "id": "术语",
          "text": "术语",
          "level": 2
        }
      ]
    },
    {
      "key": "08-microeco-amplicon-analysis",
      "shortTitle": "扩增子分析 Skill",
      "title": "把 microeco 扩增子分析工作流做成 Codex Skill",
      "excerpt": "这一篇记录如何把 R 包 microeco 的官方扩增子流程整理成一个可复用、可验证、可部署的 Codex Skill。目标不是收藏一段代码，而是让 Codex 在新的 16S/I",
      "minutes": 10,
      "html": "<h1 id=\"把-microeco-扩增子分析工作流做成-codex-skill\">把 microeco 扩增子分析工作流做成 Codex Skill</h1>\n<p>这一篇记录如何把 R 包 <code>microeco</code> 的官方扩增子流程整理成一个可复用、可验证、可部署的 Codex Skill。目标不是收藏一段代码，而是让 Codex 在新的 16S/ITS 项目里能够按照明确边界完成预处理、探索分析、可视化并写出有证据支撑的结论。</p>\n<p>项目仓库：https://github.com/Zengjia12/microeco-amplicon-analysis</p>\n<h2 id=\"先确定-skill-的边界\">先确定 Skill 的边界</h2>\n<p><code>microeco</code> 从 OTU/ASV 或类似的特征丰度表开始，不负责原始 FASTQ 的质控、引物去除、去噪、拼接和嵌合体去除。这些步骤应由 QIIME 2、DADA2 等上游工具完成。</p>\n<p>因此 Skill 明确覆盖以下下游流程：</p>\n<ol><li>特征表、样本信息表、分类表和可选系统发育树的输入检查。</li><li><code>tidy_taxonomy()</code>、<code>microtable</code> 构建、域过滤、污染过滤和丰度/出现频率过滤。</li><li>稀释、TSS、CLR/RCLR、CSS 等归一化选择。</li><li>物种组成、α 多样性、β 多样性、PCoA、PERMANOVA 和 PERMDISP。</li><li>差异分类群、环境因子 db-RDA/相关分析以及可选的 FAPROTAX 性状预测。</li><li>图表、结果表、R 对象、输入校验值、分析清单和证据摘要导出。</li></ol>\n<div class=\"callout callout--warn\">\n  <div class=\"callout__title\">不要把预测当实测</div>\n  <div class=\"callout__body\"><p>FAPROTAX、PICRUSt2 和 Tax4Fun2 的输出是性状映射或功能预测，不是基因表达、酶活性或代谢通量实测。<code>cal_func_FR(abundance_weighted = FALSE)</code> 主要反映分类群对性状的覆盖或功能冗余，不能直接写成“功能丰度”或组间功能增强。</p></div>\n</div>\n<h2 id=\"以官方教程为唯一-api-依据\">以官方教程为唯一 API 依据</h2>\n<p>Skill 内置了官方教程的快照：</p>\n<ul><li>官方教程仓库：https://github.com/ChiLiubio/microeco_tutorial</li><li>官方包仓库：https://github.com/ChiLiubio/microeco</li><li>教程快照 commit：<code>2df9bbccb70694230d83fbfbb9447a466beee13d</code></li><li>教程对应版本：microeco v2.5.0</li><li>审核时包仓库版本：microeco v2.5.1</li></ul>\n<p>审核过程中逐项对照了 <code>microtable</code>、<code>trans_abund</code>、<code>trans_alpha</code>、<code>trans_beta</code>、<code>trans_diff</code>、<code>trans_env</code>、<code>trans_func</code> 的官方源码和教程示例，确保 Skill 中没有虚构的函数名或参数。</p>\n<p>官方文献还包括 Liu 等发表在 *Nature Protocols* 的 microeco 工作流论文，以及最初发表在 *FEMS Microbiology Ecology* 的 microeco 软件论文。具体 DOI 记录在 Skill 的 <code>references/source_provenance.md</code> 中。</p>\n<h2 id=\"skill-的目录结构\">Skill 的目录结构</h2>\n<div class=\"code-block\" data-lang=\"text\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">microeco-amplicon-analysis/\n├─ SKILL.md\n├─ agents/openai.yaml\n├─ scripts/\n│  ├─ validate_inputs.R\n│  ├─ run_workflow.R\n│  └─ summarize_results.R\n└─ references/\n   ├─ workflow.md\n   ├─ conclusions.md\n   ├─ source_provenance.md\n   └─ microeco_tutorial/</code></pre>\n</div>\n<p><code>SKILL.md</code> 负责启动路由和核心约束；<code>workflow.md</code> 保存官方示例与模块映射；<code>conclusions.md</code> 规定如何把统计结果写成研究结论；三个 R 脚本分别负责输入检查、端到端分析和证据摘要生成。</p>\n<h2 id=\"分析脚本做了什么\">分析脚本做了什么</h2>\n<p><code>validate_inputs.R</code> 在正式分析前检查特征名、样本名、元数据匹配、零计数、非整数丰度、分组样本数、分类表覆盖和系统发育树 tip 对齐。</p>\n<p><code>run_workflow.R</code> 按需执行：</p>\n<div class=\"code-block\" data-lang=\"text\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">Rscript scripts/run_workflow.R --otu FEATURE.csv --samples METADATA.csv --taxonomy TAXONOMY.csv --group GROUP_COLUMN --outdir RESULTS [--tree TREE.nwk] [--seed 123] [--rarefy-depth N] [--alpha-method KW] [--permutations 999] [--diff-method KW] [--diff-filter 0.001] [--kingdom-pattern &quot;Bacteria|Archaea&quot;] [--env-cols pH,TOC] [--faprotax TRUE]</code></pre>\n</div>\n<p>脚本会拒绝未知参数，检查所选模块依赖，在任何过滤前保存 <code>dataset_raw</code>，把随机种子传给稀释过程，并记录置换次数、过滤阈值、输入 MD5 和绘图导出状态。如果没有提供稀释深度，脚本会明确警告多样性将基于未稀疏数据计算。</p>\n<p>运行完成后，再生成可追溯的证据摘要：</p>\n<div class=\"code-block\" data-lang=\"text\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">Rscript scripts/summarize_results.R --outdir RESULTS</code></pre>\n</div>\n<p>该脚本读取已经导出的结果表，生成 <code>results_summary.md</code>，把每个数值结论链接到对应表格或图片，并区分 PERMANOVA 与 PERMDISP、关联与因果、性状预测与功能实测。</p>\n<h2 id=\"为什么需要结论规则\">为什么需要结论规则</h2>\n<p>扩增子数据最容易出现的问题不是图画不出来，而是从结果中说得过多。</p>\n<ul><li>α 多样性检验是组间差异证据，不等于生态系统功能差异，也不自动说明“更健康”。</li><li>PERMANOVA 显著说明群落相异度与分组或模型项有关；如果 PERMDISP 也显著，就不能把结果只解释为群落中心位置不同。</li><li>不同差异丰度方法可能给出不同结果，应保留完整结果并报告预设主方法和敏感性分析。</li><li>环境 db-RDA 和相关分析描述关联或解释的变异，不单靠它们建立因果。</li><li>未显著不等于两组相同，不能把“没有证据”写成“证明没有差异”。</li></ul>\n<p>这些规则写进了 <code>references/conclusions.md</code>，避免模型把统计显著性直接扩写成生物学机制。</p>\n<h2 id=\"如何验证这个-skill\">如何验证这个 Skill</h2>\n<p>验证分为三层。</p>\n<p>第一层是结构校验。使用官方 <code>skill-creator</code> 的 <code>quick_validate.py</code> 检查命名、frontmatter 和未完成占位符，结果为 <code>Skill is valid!</code>。</p>\n<p>第二层是脚本语法与错误路径检查。三个 R 脚本全部通过 <code>parse()</code>；同时测试了未知参数、重复参数、非法布尔值、非法置换数、非整数丰度、环境缺失值、树缺失特征和缺少可选依赖等场景。</p>\n<p>第三层是真实回归测试。使用官方 microeco 16S 示例数据，选取 CW、IW、TW 三组的 30 个样本和 12,394 个特征，进行 11,000 深度稀释，设置随机种子 321 和 199 次置换，并运行系统发育树、环境变量、PERMANOVA、PERMDISP、差异分类群和 FAPROTAX。</p>\n<p>回归运行生成了 7 张图和完整结果表，包括：</p>\n<ul><li>原始和分析后的 <code>microtable</code> 对象；</li><li>分类组成图和 α 多样性图；</li><li>Bray-Curtis PCoA、PERMANOVA 和 PERMDISP；</li><li>差异分类群表与图；</li><li>db-RDA、环境因子检验和属级相关分析；</li><li>FAPROTAX 性状表和功能冗余结果；</li><li>自动生成的 <code>results_summary.md</code>。</li></ul>\n<h2 id=\"如何使用\">如何使用</h2>\n<p>PowerShell：</p>\n<div class=\"code-block\" data-lang=\"powershell\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-powershell\">git clone https://github.com/Zengjia12/microeco-amplicon-analysis.git &quot;$HOME\\.codex\\skills\\microeco-amplicon-analysis&quot;</code></pre>\n</div>\n<p>macOS/Linux：</p>\n<div class=\"code-block\" data-lang=\"bash\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-bash\">git clone https://github.com/Zengjia12/microeco-amplicon-analysis.git &quot;$HOME/.codex/skills/microeco-amplicon-analysis&quot;</code></pre>\n</div>\n<p>重新开启 Codex 对话后调用：</p>\n<div class=\"code-block\" data-lang=\"text\">\n  <button class=\"copy-btn\" type=\"button\" aria-label=\"复制代码\">复制</button>\n  <pre><code class=\"language-text\">Use $microeco-amplicon-analysis to analyze this 16S amplicon project.</code></pre>\n</div>\n<h2 id=\"本次实践得到的经验\">本次实践得到的经验</h2>\n<ol><li>先把官方文档、版本和 commit 固定下来，再写 Skill，可以显著减少“看起来合理但 API 不存在”的问题。</li><li>只做静态检查不够，必须拿官方示例数据跑出完整结果，才能发现参数传递、输出格式和退出状态问题。</li><li>结论生成必须由结果表驱动，不能让语言模型脱离表格补写显著性或功能机制。</li><li>原始对象、过滤后对象和分析对象要分别保存，否则复现某个过滤决策时会很困难。</li><li>发布包含上游仓库快照的 Skill 时，要排除嵌套 <code>.git</code>，否则父仓库会把它记录成 submodule/gitlink，而不是普通文件。</li></ol>\n<div class=\"callout callout--tip\">\n  <div class=\"callout__title\">继续维护</div>\n  <div class=\"callout__body\"><p>以后更新 microeco 时，先更新官方教程快照，再对照包源码、运行 <code>quick_validate.py</code> 和官方数据回归测试，最后再推送新版本。</p></div>\n</div>",
      "headings": [
        {
          "id": "先确定-skill-的边界",
          "text": "先确定 Skill 的边界",
          "level": 2
        },
        {
          "id": "以官方教程为唯一-api-依据",
          "text": "以官方教程为唯一 API 依据",
          "level": 2
        },
        {
          "id": "skill-的目录结构",
          "text": "Skill 的目录结构",
          "level": 2
        },
        {
          "id": "分析脚本做了什么",
          "text": "分析脚本做了什么",
          "level": 2
        },
        {
          "id": "为什么需要结论规则",
          "text": "为什么需要结论规则",
          "level": 2
        },
        {
          "id": "如何验证这个-skill",
          "text": "如何验证这个 Skill",
          "level": 2
        },
        {
          "id": "如何使用",
          "text": "如何使用",
          "level": 2
        },
        {
          "id": "本次实践得到的经验",
          "text": "本次实践得到的经验",
          "level": 2
        }
      ]
    }
  ]
};
