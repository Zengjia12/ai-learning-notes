/**
 * 构建脚本：把 content/*.md 编译成 assets/js/content.js
 * 用法：node build.mjs
 * 说明：输出为 window.NOTES_DATA，用 <script> 加载，
 *       这样 file:// 直接双击打开也不会被 CORS 拦住。
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const CONTENT_DIR = join(ROOT, 'content');
const OUT_FILE = join(ROOT, 'assets', 'js', 'content.js');

/* ---------------- 工具 ---------------- */

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function inline(text) {
  let s = escapeHtml(text);
  const codes = [];

  // 行内代码先抽出，避免内部被后续规则处理
  s = s.replace(/`([^`]+)`/g, (_, c) => {
    codes.push(c);
    return `\u0000${codes.length - 1}\u0000`;
  });

  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[Number(i)]}</code>`);
  return s;
}

const CALLOUT_DEFAULT = { tip: '提示', warn: '注意', danger: '重要', info: '说明' };

/* ---------------- 行级渲染 ---------------- */

function renderCodeBlock(lines, lang) {
  const code = lines.join('\n');
  const langLabel = lang ? `<span class="code-lang">${escapeHtml(lang)}</span>` : '';
  return `<div class="code-block" data-lang="${escapeHtml(lang || '')}">
  ${langLabel}
  <button class="copy-btn" type="button" aria-label="复制代码">复制</button>
  <pre><code class="language-${escapeHtml(lang || 'plain')}">${escapeHtml(code)}</code></pre>
</div>`;
}

function renderTable(rows) {
  const cells = (line) =>
    line.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

  const head = cells(rows[0]);
  const body = rows.slice(2).map(cells);

  const thead = `<thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead>`;
  const tbody = body.length
    ? `<tbody>${body
        .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`
    : '';

  return `<div class="table-wrap"><table>${thead}${tbody}</table></div>`;
}

function slugify(text, used) {
  let base = text
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (!base) base = 'section';
  let id = base;
  let i = 2;
  while (used.has(id)) id = `${base}-${i++}`;
  used.add(id);
  return id;
}

/* ---------------- 块级解析 ---------------- */

function parseBlocks(lines, headings, usedIds) {
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // 空行
    if (!trimmed) { i++; continue; }

    // 代码围栏
    if (/^```/.test(trimmed)) {
      const lang = trimmed.slice(3).trim();
      const buf = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i].trim())) {
        buf.push(lines[i]);
        i++;
      }
      i++; // 跳过结束围栏
      out.push(renderCodeBlock(buf, lang));
      continue;
    }

    // 容器 :::  xxx  ...  :::
    if (/^:::\s*\w*/.test(trimmed) && !/^:::\s*$/.test(trimmed)) {
      const header = trimmed.replace(/^:::\s*/, '');
      const [type, ...rest] = header.split(/\s+/);
      const title = rest.join(' ') || CALLOUT_DEFAULT[type] || '说明';
      const buf = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ':::') {
        buf.push(lines[i]);
        i++;
      }
      i++; // 跳过 :::
      out.push(
        `<div class="callout callout--${type}">
  <div class="callout__title">${inline(title)}</div>
  <div class="callout__body">${parseBlocks(buf, headings, usedIds)}</div>
</div>`
      );
      continue;
    }

    // 标题
    const h = trimmed.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      const text = h[2].trim();
      const id = slugify(text, usedIds);
      if (level <= 3) headings.push({ id, text, level });
      out.push(`<h${level} id="${id}">${inline(text)}</h${level}>`);
      i++;
      continue;
    }

    // 水平线
    if (/^---+$/.test(trimmed)) {
      out.push('<hr>');
      i++;
      continue;
    }

    // 表格
    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(lines[i].trim());
        i++;
      }
      out.push(renderTable(rows));
      continue;
    }

    // 无序列表
    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        let item = lines[i].trim().replace(/^[-*]\s+/, '');
        // 复选框
        const check = item.match(/^\[([ xX])\]\s*(.*)$/);
        if (check) {
          const done = check[1].toLowerCase() === 'x';
          items.push(`<li class="check-item${done ? ' is-done' : ''}"><span class="box"></span><span>${inline(check[2])}</span></li>`);
        } else {
          items.push(`<li>${inline(item)}</li>`);
        }
        i++;
      }
      out.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    // 有序列表
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(`<li>${inline(lines[i].trim().replace(/^\d+\.\s+/, ''))}</li>`);
        i++;
      }
      out.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    // 引用块
    if (trimmed.startsWith('>')) {
      const buf = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        buf.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      out.push(`<blockquote>${parseBlocks(buf, [], new Set())}</blockquote>`);
      continue;
    }

    // 段落（连续非空行合并）
    const buf = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,4}\s|```|:::|[-*]\s|\d+\.\s|>|\|)/.test(lines[i].trim())
    ) {
      buf.push(lines[i].trim());
      i++;
    }
    if (buf.length) out.push(`<p>${inline(buf.join(' '))}</p>`);
  }

  return out.join('\n');
}

/* ---------------- 组装 ---------------- */

const ORDER_TITLES = {
  '00-roadmap': '学习路线图',
  '01-env': '环境准备',
  '02-deepseek-codex': 'DeepSeek × Codex',
  '03-create-project': '创建项目',
  '04-ai-pairing': 'AI 结对编程',
  '05-submit': '作业提交',
  '06-deploy-github': '部署到 GitHub',
  '07-git-cheatsheet': 'Git 速查',
  '08-faq': '常见问题',
};

const files = readdirSync(CONTENT_DIR).filter((f) => f.endsWith('.md')).sort();

const chapters = files.map((file) => {
  const key = file.replace(/\.md$/, '');
  const raw = readFileSync(join(CONTENT_DIR, file), 'utf8');
  const lines = raw.split(/\r?\n/);

  const headings = [];
  const usedIds = new Set();
  const html = parseBlocks(lines, headings, usedIds);

  // 一级标题作为章节标题
  const h1 = lines.find((l) => /^#\s+/.test(l.trim()));
  const title = h1 ? h1.trim().replace(/^#\s+/, '') : ORDER_TITLES[key] || key;

  // 简介：第一个非标题非空段落
  let excerpt = '';
  for (const l of lines) {
    const t = l.trim();
    if (t && !t.startsWith('#') && !t.startsWith(':::') && !t.startsWith('|')) {
      excerpt = t.replace(/[*`]/g, '').slice(0, 90);
      break;
    }
  }

  const chars = raw.replace(/\s/g, '').length;
  const minutes = Math.max(1, Math.round(chars / 380));

  return {
    key,
    shortTitle: ORDER_TITLES[key] || title,
    title,
    excerpt,
    minutes,
    html,
    headings: headings.filter((h) => h.level === 2),
  };
});

const payload = {
  generatedAt: new Date().toISOString().slice(0, 10),
  chapters,
};

writeFileSync(
  OUT_FILE,
  `/* 由 build.mjs 自动生成，请勿直接编辑。源文件在 content/*.md */\nwindow.NOTES_DATA = ${JSON.stringify(payload, null, 2)};\n`,
  'utf8'
);

const totalChars = chapters.reduce((n, c) => n + c.html.length, 0);
console.log(`✓ 编译 ${chapters.length} 个章节`);
chapters.forEach((c) => console.log(`  · ${c.shortTitle} (${c.minutes} 分钟)`));
console.log(`✓ 输出 ${OUT_FILE} (${(totalChars / 1024).toFixed(1)} KB HTML)`);
