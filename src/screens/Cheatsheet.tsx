import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { EyeOff, Filter, ListFilter, Search, Star } from 'lucide-react';
import { getAllCheatsheets, useAsync } from '../lib/data';
import { useStore } from '../lib/store';
import CheatCard from './CheatCard';
import { openSearch } from './SearchPalette';

type Mode = 'all' | 'puzzles' | 'weak';

export default function Cheatsheet() {
  const { track = 'js', anchor } = useParams();
  const { isWeak, weakCount } = useStore();
  const all = useAsync(getAllCheatsheets, []);
  const [mode, setMode] = useState<Mode>('all');
  const [hide, setHide] = useState(() => localStorage.getItem('ipn.hide') === '1');
  useEffect(() => { localStorage.setItem('ipn.hide', hide ? '1' : '0'); }, [hide]);

  const cs = all?.find(c => c.id === track);

  // scroll to a section or card when the URL has an anchor (from the side contents or search)
  useEffect(() => {
    if (!cs || !anchor) return;
    const el = document.getElementById(`card-${anchor}`) || document.getElementById(`sec-${anchor}`);
    if (!el) return;
    el.scrollIntoView({ block: 'start' });
    el.classList.add('flash');
    const t = setTimeout(() => el.classList.remove('flash'), 1800);
    return () => clearTimeout(t);
  }, [cs, anchor, mode]);

  const sections = useMemo(() => {
    if (!cs) return [];
    return cs.sections
      .map(s => ({ ...s, cards: s.cards.filter(c => mode === 'all' || (mode === 'puzzles' ? c.kind === 'puzzle' : isWeak(c.id))) }))
      .filter(s => s.cards.length);
  }, [cs, mode, isWeak]);

  if (all === undefined) return <p className="mute">Loading…</p>;
  if (all === null) return <p>Could not load the cheatsheet. Check your connection and reload.</p>;
  if (!cs) return <Navigate to="/cheatsheet/js" replace />;

  const total = cs.sections.reduce((n, s) => n + s.cards.length, 0);
  const puzzles = cs.sections.reduce((n, s) => n + s.cards.filter(c => c.kind === 'puzzle').length, 0);

  return (
    <div className="wide">
      <div className="cs-head">
        <div>
          <h1>{cs.title} cheatsheet</h1>
          <p className="sub">{total} cards · {puzzles} output puzzles. Star what you keep forgetting.</p>
        </div>
        <button className="alt" onClick={openSearch}><Search size={16} /> Search <kbd>Ctrl K</kbd></button>
      </div>

      <div className="toolbar">
        <div className="seg" role="tablist">
          <button className={mode === 'all' ? 'on' : ''} onClick={() => setMode('all')}><ListFilter size={15} /> All</button>
          <button className={mode === 'puzzles' ? 'on' : ''} onClick={() => setMode('puzzles')}><Filter size={15} /> Output puzzles</button>
          <button className={mode === 'weak' ? 'on' : ''} onClick={() => setMode('weak')}><Star size={15} /> Weak ({weakCount})</button>
        </div>
        <label className="switch"><input type="checkbox" checked={hide} onChange={e => setHide(e.target.checked)} /><EyeOff size={15} /> Hide answers</label>
      </div>

      <nav className="chips">
        {cs.sections.map(s => <Link key={s.id} to={`/cheatsheet/${cs.id}/${s.id}`}>{s.title}</Link>)}
      </nav>

      {sections.length === 0 && <div className="card mute">Nothing here yet. {mode === 'weak' ? 'Tap the star on a card to add it.' : ''}</div>}
      {sections.map(s => (
        <section key={s.id} id={`sec-${s.id}`} className="cs-sec">
          <h2>{s.title} <small>{s.cards.length}</small></h2>
          <div className="cs-grid">
            {s.cards.map(c => <CheatCard key={c.id} card={c} trackId={cs.id} hide={hide} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
