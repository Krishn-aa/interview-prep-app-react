import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Eye, RotateCcw, Shuffle, Star } from 'lucide-react';
import { getAllCards, useAsync, type FlatCard } from '../lib/data';
import { Fmt } from '../lib/format';
import { useStore } from '../lib/store';
import Code from './Code';

const shuffle = <T,>(a: T[]): T[] => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

export default function Practice() {
  const cards = useAsync(getAllCards, []);
  const [seed, setSeed] = useState(0);
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  const { toggleWeak, isWeak } = useStore();
  const deck: FlatCard[] = useMemo(() => shuffle((cards || []).filter(c => c.kind === 'puzzle' && c.code)), [cards, seed]);

  if (cards === undefined) return <p className="mute">Loading…</p>;
  if (cards === null) return <p>Could not load puzzles. Check your connection and reload.</p>;

  const next = () => { setShown(false); setI(n => n + 1); };
  const restart = () => { setSeed(s => s + 1); setI(0); setShown(false); };

  if (i >= deck.length) {
    return (
      <div className="narrow">
        <h1>Round complete</h1>
        <p className="sub">You went through all {deck.length} puzzles. Check your <Link to="/weak">weak spots</Link> or go again.</p>
        <button onClick={restart}><Shuffle size={16} /> Shuffle and restart</button>
      </div>
    );
  }
  const c = deck[i];
  return (
    <div className="narrow">
      <div className="cs-head">
        <div><h1>Output puzzles</h1><p className="sub">Say the output out loud first, then reveal.</p></div>
        <button className="alt" onClick={restart}><Shuffle size={16} /> Shuffle</button>
      </div>
      <div className="bar"><i style={{ width: `${(100 * i) / deck.length}%` }} /></div>
      <div className="card practice">
        <div className="row"><b>{c.title}</b><span className="mute">{i + 1} / {deck.length}</span></div>
        <small className="mute">{c.sectionTitle}</small>
        <Code code={c.code as string} />
        {!shown ? (
          <button onClick={() => setShown(true)}><Eye size={16} /> Reveal output</button>
        ) : (
          <>
            <div className="lbl">Output</div>
            <pre className="out">{c.output}</pre>
            {c.why && <p className="why"><b>Why:</b> <Fmt text={c.why} /></p>}
            <div className="actions">
              <button className="ok" onClick={next}><Check size={16} /> Got it</button>
              <button className="alt" onClick={() => { if (!isWeak(c.id)) toggleWeak(c.id); next(); }}><Star size={16} /> Flag as weak spot</button>
            </div>
          </>
        )}
      </div>
      {!shown && <button className="alt" onClick={next}><RotateCcw size={15} /> Skip</button>}
    </div>
  );
}
