import { Link } from 'react-router-dom';
import { ChevronRight, Lock } from 'lucide-react';
import { getIndex, useAsync } from '../lib/data';
import { trackIcon } from '../lib/icons';

export default function Library() {
  const ix = useAsync(getIndex, []);
  if (ix === undefined) return <p className="mute">Loading…</p>;
  if (ix === null) return <p>Could not load notes. Check your connection and reload.</p>;
  return (
    <>
      <h1>Deep-dive notes</h1>
      <p className="sub">The full story behind the cheatsheet: explanations, diagrams and puzzles.</p>
      {ix.tracks.map(t => {
        const Icon = trackIcon(t.icon);
        return (
          <section className="track" key={t.id}>
            <header>
              <span className="ic acc"><Icon size={22} /></span>
              <div><h2>{t.title}</h2><small className="mute">{t.topics.filter(p => !p.soon).length} notes{t.topics.some(p => p.soon) ? ` · ${t.topics.filter(p => p.soon).length} coming soon` : ''}</small></div>
            </header>
            <div className="grid">
              {t.topics.map(p => p.soon ? (
                <div className="topic soon" key={p.id}><span>{p.title}</span><span className="pill"><Lock size={12} /> coming soon</span></div>
              ) : (
                <Link className="topic" key={p.id} to={`/topic/${p.id}`}><span>{p.title}</span><span className="end"><ChevronRight size={16} /></span></Link>
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
