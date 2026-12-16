import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Dices, Layers, Lock, MessageSquare, Search, Star } from 'lucide-react';
import { getAllCards, getIndex, useAsync } from '../lib/data';
import { trackIcon } from '../lib/icons';
import { useStore } from '../lib/store';
import { openSearch } from './SearchPalette';

export default function Home() {
  const { weakCount, state } = useStore();
  const cards = useAsync(getAllCards, []);
  const ix = useAsync(getIndex, []);
  const comments = Object.values(state.comments).reduce((n, l) => n + l.length, 0);
  const puzzles = cards ? cards.filter(c => c.kind === 'puzzle').length : 0;
  const notes = ix ? ix.tracks.flatMap(t => t.topics).filter(t => !t.soon).length : 0;

  return (
    <>
      <section className="hero">
        <div>
          <h1>Interview cheatsheet</h1>
          <p>Dense, scannable revision cards with gotchas and verified output puzzles. Deep-dive notes when you need the full story.</p>
          <button className="btn light" onClick={openSearch}><Search size={16} /> Search everything <kbd>Ctrl K</kbd></button>
        </div>
      </section>

      <div className="tiles">
        <Link className="tile" to="/cheatsheet/js">
          <span className="ic acc"><Layers size={22} /></span>
          <div><b>JavaScript cheatsheet</b><small>{cards ? `${cards.length} cards` : '…'} · closures, this, promises, event loop</small></div>
          <ArrowRight size={18} />
        </Link>
        <Link className="tile" to="/practice">
          <span className="ic fire"><Dices size={22} /></span>
          <div><b>Output puzzles</b><small>{puzzles} to predict, shuffled</small></div>
          <ArrowRight size={18} />
        </Link>
        <Link className="tile" to="/weak">
          <span className="ic due"><Star size={22} /></span>
          <div><b>Weak spots</b><small>{weakCount ? `${weakCount} flagged` : 'Star the cards you forget'}</small></div>
          <ArrowRight size={18} />
        </Link>
        <Link className="tile" to="/library">
          <span className="ic ok"><BookOpen size={22} /></span>
          <div><b>Deep-dive notes</b><small>{notes} detailed notes with diagrams</small></div>
          <ArrowRight size={18} />
        </Link>
        <Link className="tile" to="/comments">
          <span className="ic acc"><MessageSquare size={22} /></span>
          <div><b>My comments</b><small>{comments ? `${comments} comments` : 'Your own notes on any card'}</small></div>
          <ArrowRight size={18} />
        </Link>
      </div>

      {ix?.cheatsheets?.some(c => c.soon) && (
        <>
          <h2>Coming next</h2>
          <div className="soonrow">
            {ix.cheatsheets.filter(c => c.soon).map(c => {
              const Icon = trackIcon(c.icon);
              return <span className="pill" key={c.id}><Icon size={13} /> {c.title} <Lock size={11} /></span>;
            })}
          </div>
        </>
      )}
    </>
  );
}
