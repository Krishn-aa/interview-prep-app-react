import { type ReactNode } from 'react';

const KW = 'const|let|var|function|return|if|else|for|while|do|new|class|extends|super|this|async|await|try|catch|finally|throw|typeof|instanceof|in|of|static|get|set|yield|true|false|null|undefined|delete|void|break|continue|switch|case|default';
const RE = new RegExp(`(\\/\\/.*$|\\/\\*[\\s\\S]*?\\*\\/)|('(?:\\\\.|[^'\\\\\\n])*'|"(?:\\\\.|[^"\\\\\\n])*"|\`(?:\\\\.|[^\`\\\\])*\`)|\\b(${KW})\\b|\\b(\\d+(?:\\.\\d+)?n?)\\b`, 'gm');

/** Tiny JS highlighter: comments, strings, keywords, numbers. Returns React nodes (no HTML injection). */
export function highlight(src: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0, m: RegExpExecArray | null, k = 0;
  RE.lastIndex = 0;
  while ((m = RE.exec(src))) {
    if (m.index > last) out.push(src.slice(last, m.index));
    const cls = m[1] ? 'tk-c' : m[2] ? 'tk-s' : m[3] ? 'tk-k' : 'tk-n';
    out.push(<span key={k++} className={cls}>{m[0]}</span>);
    last = m.index + m[0].length;
    if (m[0].length === 0) RE.lastIndex++;
  }
  if (last < src.length) out.push(src.slice(last));
  return out;
}

export default function Code({ code, className }: { code: string; className?: string }) {
  return <pre className={className}><code>{highlight(code)}</code></pre>;
}
