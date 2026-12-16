import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { getAllCards, useAsync } from '../lib/data';
import { useStore } from '../lib/store';
import CheatCard from './CheatCard';

export default function Weak() {
  const cards = useAsync(getAllCards, []);
  const { isWeak } = useStore();
  if (cards === undefined) return <p className="mute">Loading…</p>;
  if (cards === null) return <p>Could not load cards. Check your connection and reload.</p>;
  const weak = cards.filter(c => isWeak(c.id));
  return (
    <div className="wide">
      <h1>Weak spots</h1>
      <p className="sub">Your night-before-the-interview list. {weak.length} flagged.</p>
      {weak.length === 0 && (
        <div className="card mute"><Star size={16} /> Nothing flagged yet. Tap the star on any card in the <Link to="/cheatsheet/js">cheatsheet</Link> or while practicing.</div>
      )}
      <div className="cs-grid">
        {weak.map(c => <CheatCard key={c.id} card={c} trackId={c.trackId} sectionLabel={c.sectionTitle} />)}
      </div>
    </div>
  );
}
