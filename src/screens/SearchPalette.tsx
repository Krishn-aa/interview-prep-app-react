import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, CornerDownLeft, Layers, Search as SearchIcon } from 'lucide-react';
import { flatten, getAllCards, getIndex, getTopic } from '../lib/data';

export const openSearch = () => window.dispatchEvent(new Event('open-search'));

interface Entry { key: string; kind: 'card' | 'note'; title: string; where: string; text: string; href: string }

async function buildIndex(): Promise<Entry[]> {
  const [cards, ix] = await Promise.all([getAllCards(), getIndex()]);
  const entries: Entry[] = cards.map(c => ({
    key: 'c:' + c.id, kind: 'card', title: c.title, where: `${c.trackTitle} · ${c.sectionTitle}`,
    text: [c.title, ...c.bullets, c.gotcha, c.code, c.why].filter(Boolean).join(' ').toLowerCase(),
    href: `/cheatsheet/${c.trackId}/${c.id}`,
  }));
  const topics = await Promise.all(flatten(ix).map(async m => ({ m, t: await getTopic(m.file) })));
  for (const { m, t } of topics) {
    entries.push({
      key: 'n:' + m.id, kind: 'note', title: t.title, where: 'Deep-dive note',
      text: [t.title, ...(t.summary || []), ...t.points.map(p => p.text), ...(t.quiz || []).map(q => q.q)].join(' ').toLowerCase(),
      href: `/topic/${m.id}`,
    });
  }
  return entries;
}

export default function SearchPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const [index, setIndex] = useState<Entry[] | null>(null);
  const nav = useNavigate();
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /INPUT|TEXTAREA/.test((e.target as HTMLElement)?.tagName || '');
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(o => !o); }
      else if (e.key === '/' && !typing) { e.preventDefault(); setOpen(true); }
      else if (e.key === 'Escape') setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-search', onOpen);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('open-search', onOpen); };
  }, []);

  useEffect(() => {
    if (!open) return;
    setQ(''); setSel(0);
    setTimeout(() => input.current?.focus(), 0);
    if (!index) buildIndex().then(setIndex).catch(() => setIndex([]));
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const results = useMemo(() => {
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!index || !tokens.length) return [];
    return index
      .map(e => {
        if (!tokens.every(t => e.text.includes(t))) return null;
        const title = e.title.toLowerCase();
        const score = tokens.reduce((s, t) => s + (title.includes(t) ? 10 : 0) + (title.startsWith(t) ? 5 : 0), 0) + (e.kind === 'card' ? 1 : 0);
        return { e, score };
      })
      .filter((x): x is { e: Entry; score: number } => !!x)
      .sort((a, b) => b.score - a.score)
      .slice(0, 30)
      .map(x => x.e);
  }, [q, index]);

  useEffect(() => setSel(0), [q]);
  useEffect(() => { document.getElementById('sr-' + sel)?.scrollIntoView({ block: 'nearest' }); }, [sel]);

  const go = (e?: Entry) => { if (!e) return; setOpen(false); nav(e.href); };
  if (!open) return null;

  return (
    <div className="sp-back" onMouseDown={() => setOpen(false)}>
      <div className="sp" onMouseDown={e => e.stopPropagation()}>
        <div className="sp-in">
          <SearchIcon size={18} />
          <input ref={input} value={q} placeholder="Search cards and notes: closure, setTimeout, Promise.all…" onChange={e => setQ(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setSel(s => Math.min(s + 1, results.length - 1)); }
              else if (e.key === 'ArrowUp') { e.preventDefault(); setSel(s => Math.max(s - 1, 0)); }
              else if (e.key === 'Enter') go(results[sel]);
            }} />
          <kbd>Esc</kbd>
        </div>
        <div className="sp-list">
          {!index && <div className="sp-empty">Loading…</div>}
          {index && !q && <div className="sp-empty">Type to search all {index.length} cards and notes.</div>}
          {index && q && results.length === 0 && <div className="sp-empty">No matches.</div>}
          {results.map((e, i) => (
            <button key={e.key} id={'sr-' + i} className={'sp-item' + (i === sel ? ' on' : '')} onMouseEnter={() => setSel(i)} onClick={() => go(e)}>
              {e.kind === 'card' ? <Layers size={16} /> : <BookOpen size={16} />}
              <span><b>{e.title}</b><small>{e.where}</small></span>
              {i === sel && <CornerDownLeft size={14} />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
