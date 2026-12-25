import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import katex from 'katex';

function renderLatex(expr, displayMode) {
  try {
    return katex.renderToString(expr.trim(), {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
    });
  } catch {
    return expr;
  }
}

function renderInlineSegments(text, keyPrefix) {
  // Split display-less inline math ($...$ or \(...\)), bold (**...**), and inline code (`...`)
  const tokenRegex = /(\\\([\s\S]+?\\\)|\$[^$\n]+?\$|\*\*[^*\n]+?\*\*|`[^`\n]+?`)/g;
  const parts = [];
  let lastIndex = 0;
  let match;
  let idx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('\\(') && token.endsWith('\\)')) {
      const html = renderLatex(token.slice(2, -2), false);
      parts.push(
        <span
          key={`${keyPrefix}-m-${idx++}`}
          className="inline-block align-middle"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } else if (token.startsWith('$') && token.endsWith('$')) {
      const html = renderLatex(token.slice(1, -1), false);
      parts.push(
        <span
          key={`${keyPrefix}-m-${idx++}`}
          className="inline-block align-middle"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`${keyPrefix}-b-${idx++}`} className="font-bold text-[#134E4A]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={`${keyPrefix}-c-${idx++}`}
          className="rounded-md bg-[#ECFDF5] px-1.5 py-0.5 font-mono text-[0.86em] font-semibold text-[#0F766E] border border-[#D1FAE5]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

function CodeBlock({ code, lang }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="my-2.5 overflow-hidden rounded-xl border border-[#D1FAE5] bg-[#0F172A] text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-3 py-1.5 text-[11px] font-semibold text-slate-300">
        <span className="uppercase">{lang || 'code'}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] text-emerald-300 hover:bg-slate-800"
        >
          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function renderProseBlock(blockText, blockKey) {
  // Handle display math blocks $$...$$ or \[...\] inside prose
  const mathRegex = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\])/g;
  const segments = blockText.split(mathRegex);

  return segments.map((seg, sIdx) => {
    if (!seg) return null;
    if ((seg.startsWith('$$') && seg.endsWith('$$')) || (seg.startsWith('\\[') && seg.endsWith('\\]'))) {
      const inner = seg.slice(2, -2);
      const html = renderLatex(inner, true);
      return (
        <div
          key={`${blockKey}-dm-${sIdx}`}
          className="my-2.5 overflow-x-auto rounded-xl border border-[#D1FAE5] bg-[#ECFDF5]/60 px-3 py-2 text-center"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }

    const lines = seg.split('\n');
    const nodes = [];
    let listItems = [];
    let orderedList = false;

    const flushList = (keySuffix) => {
      if (listItems.length === 0) return;
      const Tag = orderedList ? 'ol' : 'ul';
      nodes.push(
        <Tag
          key={`${blockKey}-list-${keySuffix}`}
          className={`my-2 space-y-1.5 pl-5 text-sm leading-relaxed text-[#134E4A] ${
            orderedList ? 'list-decimal' : 'list-disc'
          }`}
        >
          {listItems.map((item, i) => (
            <li key={`${blockKey}-li-${keySuffix}-${i}`}>{renderInlineSegments(item, `${blockKey}-li-${keySuffix}-${i}`)}</li>
          ))}
        </Tag>
      );
      listItems = [];
    };

    lines.forEach((line, lIdx) => {
      const trimmed = line.trim();
      if (!trimmed) {
        flushList(lIdx);
        return;
      }

      const ulMatch = /^[-*•]\s+(.+)$/.exec(trimmed);
      const olMatch = /^\d+[.)]\s+(.+)$/.exec(trimmed);
      if (ulMatch) {
        if (orderedList && listItems.length > 0) flushList(lIdx);
        orderedList = false;
        listItems.push(ulMatch[1]);
        return;
      }
      if (olMatch) {
        if (!orderedList && listItems.length > 0) flushList(lIdx);
        orderedList = true;
        listItems.push(olMatch[1]);
        return;
      }

      flushList(lIdx);

      const hMatch = /^#{1,4}\s+(.+)$/.exec(trimmed);
      if (hMatch) {
        nodes.push(
          <h4
            key={`${blockKey}-h-${lIdx}`}
            className="mt-3 mb-1 font-display text-sm font-extrabold text-[#0F766E]"
          >
            {renderInlineSegments(hMatch[1], `${blockKey}-h-${lIdx}`)}
          </h4>
        );
        return;
      }

      nodes.push(
        <p key={`${blockKey}-p-${lIdx}`} className="my-1.5 text-sm leading-relaxed text-[#134E4A]">
          {renderInlineSegments(trimmed, `${blockKey}-p-${lIdx}`)}
        </p>
      );
    });

    flushList('end');
    return <div key={`${blockKey}-seg-${sIdx}`}>{nodes}</div>;
  });
}

export function FormattedAiMessage({ content }) {
  const raw = String(content || '');
  const blocks = raw.split(/(```[\w-]*\n[\s\S]*?```)/g);

  return (
    <div className="space-y-1 break-words">
      {blocks.map((block, index) => {
        if (!block) return null;
        if (block.startsWith('```') && block.endsWith('```')) {
          const firstNewline = block.indexOf('\n');
          const lang = firstNewline > 3 ? block.slice(3, firstNewline).trim() : '';
          const code = firstNewline >= 0 ? block.slice(firstNewline + 1, -3) : block.slice(3, -3);
          return <CodeBlock key={`code-${index}`} lang={lang} code={code} />;
        }
        return renderProseBlock(block, `prose-${index}`);
      })}
    </div>
  );
}
