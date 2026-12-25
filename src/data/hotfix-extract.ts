/**
 * hotfix-extract.ts —— 从暴雪官方热修蓝帖 HTML 中精准提取某个职业或副本的专属 <li>...</li> 嵌套段落。
 * 绝不编造任何文字，100% 源自 data/site.db 的官方蓝帖。
 */
export interface ExtractedHotfix {
  date_iso: string;
  date_label: string;
  source_url: string;
  html: string;
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * 找到 <li><strong>Target</strong>...匹配完整嵌套 <li>...</li>（通过扫描 <li> / </li> 深度）。
 */
export function extractSectionByHeading(html: string, label: string): string | null {
  if (!html) return null;
  const re = new RegExp(`<li\\b[^>]*>\\s*<strong>\\s*${escapeRegExp(label)}\\s*<\\/strong>`, "i");
  const m = re.exec(html);
  if (!m) return null;

  const start = m.index;
  const tagRe = /<\/?li\b[^>]*>/gi;
  tagRe.lastIndex = start;
  let depth = 0;
  let end = -1;
  let tok: RegExpExecArray | null;
  while ((tok = tagRe.exec(html))) {
    if (tok[0].startsWith("</")) {
      depth--;
      if (depth === 0) {
        end = tagRe.lastIndex;
        break;
      }
    } else {
      depth++;
    }
  }
  if (end <= start) return null;
  const slice = html.slice(start, end);
  // Strip outer <li><strong>Label</strong> and trailing </li> so we can render clean bullets
  const inner = slice
    .replace(/^<li\b[^>]*>\s*<strong>[^<]*<\/strong>\s*/i, "")
    .replace(/<\/li>\s*$/i, "")
    .trim();
  return inner || null;
}

export function extractHotfixEntries(
  rows: { date_iso: string; date_label: string; html: string; source_url: string }[],
  labels: string[],
  limit = 4,
): ExtractedHotfix[] {
  const out: ExtractedHotfix[] = [];
  for (const r of rows) {
    for (const label of labels) {
      const part = extractSectionByHeading(r.html, label);
      if (part) {
        out.push({
          date_iso: r.date_iso,
          date_label: r.date_label,
          source_url: r.source_url,
          html: part,
        });
        break;
      }
    }
    if (out.length >= limit) break;
  }
  return out;
}
