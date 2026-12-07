# Git 命令速查与场景手册

背命令没用，按**场景**记才管用。下面每一条都是"我想做某件事 → 敲这几行"。

## 日常三件套

```bash
git status              # 我现在处于什么状态（最常用，迷路了就敲它）
git add .               # 把所有改动加入暂存区
git commit -m "说明"    # 提交
git push                # 推到远程
git pull                # 拉取远程更新
```

`git status` 是安全词。任何时候不知道发生了什么，先敲它，它会告诉你哪些文件改了、在哪个分支、有没有冲突。

## 场景：提交前发现改错了，想撤销

**还没 `git add`**（改动还在工作区）：

```bash
git checkout -- 文件名      # 丢弃这个文件的改动
git checkout .             # 丢弃全部改动（危险，不可恢复）
```

新版 Git 推荐写法：

```bash
git restore 文件名
git restore .
```

**已经 `git add` 但还没 commit**：

```bash
git restore --staged 文件名   # 从暂存区撤出，改动还保留
```

**已经 commit 但还没 push**：

```bash
git reset --soft HEAD~1     # 撤销提交，改动保留在暂存区
git reset --mixed HEAD~1    # 撤销提交，改动保留在工作区（默认）
git reset --hard HEAD~1     # 撤销提交并丢弃改动（危险）
```

**已经 push 了**：不要 reset，会破坏别人的历史。用反向提交：

```bash
git revert 提交哈希
```

## 场景：想看看我改了什么

```bash
git diff                    # 工作区 vs 暂存区
git diff --staged           # 暂存区 vs 最后一次提交
git diff HEAD               # 工作区 vs 最后一次提交
git log --oneline -10       # 最近 10 条提交
git log --oneline --graph   # 带分支图
git show 提交哈希            # 看某次提交的具体改动
```

## 场景：分支操作

```bash
git branch                  # 列出本地分支
git branch 新分支名          # 创建分支
git checkout -b 新分支名     # 创建并切换（最常用）
git switch 分支名            # 切换（新版推荐）
git merge 分支名             # 把某分支合并到当前分支
git branch -d 分支名         # 删除已合并的分支
```

作业场景下分支用得不多，但改大功能前开个分支是好习惯：改坏了直接切回 `main`，不用慌。

## 场景：远程仓库相关

```bash
git remote -v                        # 看远程地址
git remote add origin 地址            # 添加远程
git remote set-url origin 新地址      # 改地址
git remote remove origin             # 删除远程
git push -u origin main              # 首次推送并建立跟踪
git push                             # 之后直接推
git pull origin main                 # 拉取并合并
git fetch origin                     # 只拉取不合并（更安全）
```

## 场景：文件已经在仓库里，但我想让 Git 忽略它

加 `.gitignore` 对已跟踪文件无效，要先从索引移除：

```bash
git rm --cached 文件名
git rm -r --cached 目录名
git commit -m "chore: 停止跟踪 xxx"
```

文件本身还在磁盘上，只是 Git 不再管它。

## 场景：改了文件名大小写没生效

Git 在 Windows 上默认忽略大小写变化：

```bash
git mv 旧名 新名
# 或者
git config core.ignorecase false
```

## 场景：冲突了怎么办

`git pull` 或 `git merge` 后提示 `CONFLICT`，文件里会出现：

```
<<<<<<< HEAD
你的改动
=======
别人的改动
>>>>>>> origin/main
```

处理步骤：

1. 打开冲突文件，手动决定保留哪部分，删掉 `<<<<<<<`、`=======`、`>>>>>>>` 这三行标记
2. 保存文件
3. `git add 冲突文件`
4. `git commit`

想放弃这次合并，回到合并前：

```bash
git merge --abort
```

## 场景：commit 信息写错了（还没 push）

```bash
git commit --amend -m "新的说明"
```

::: warn 注意
`--amend` 会改写提交哈希。如果已经 push 过，需要 force push，团队协作里会造成麻烦。个人作业仓库无所谓。
:::

## 场景：想看某一行代码是谁写的

```bash
git blame 文件名
```

输出每行前面带提交哈希、作者、时间。排查"这行为什么这么写"很有用。

## 场景：仓库越来越大，历史太乱想重来

个人作业项目的极简做法：

```bash
rm -rf .git          # 删掉所有版本历史
git init
git branch -M main
git add .
git commit -m "feat: 重新初始化"
git remote add origin 地址
git push -u origin main --force
```

::: danger 这会永久丢失所有历史
只在个人项目、确定不需要回溯时这么做。团队仓库绝对不行。
:::

## 一张图记住 Git 的四个区域

```text
工作区            暂存区            本地仓库          远程仓库
(你的文件)  --add-->  (index)  --commit-->  (.git)  --push-->  (GitHub)
              <--restore--        <--reset--         <--pull--
```

- 文件在**工作区**被修改 → `git status` 显示红色
- `git add` 后进入**暂存区** → 显示绿色
- `git commit` 后进入**本地仓库** → 有历史记录了
- `git push` 后同步到**远程** → 别人能看到了

理解这四个区域，上面所有命令都不用背——你只是在四个格子之间搬东西。

## 最容易记住的三条建议

1. **提交要小、要勤。** 一个功能一次提交，别攒一天再提交。
2. **push 前先 pull。** 养成习惯，能避免绝大多数 rejected。
3. **不确定就先 `git status` 和 `git log`。** 看清楚再动手，比事后恢复便宜得多。
