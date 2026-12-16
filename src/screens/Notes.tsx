import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { useStore } from '../lib/store';

export default function Notes() {
  const { state } = useStore();
  const all = Object.values(state.comments).flat().sort((a, b) => b.at - a.at);
  return (
    <>
      <h1>My comments</h1>
      <p className="sub">Every comment you have written, newest first.</p>
      {all.length ? all.map(c => (
        <Link className="link" key={c.at} to={c.href || `/topic/${c.topic}`}>
          <div className="card hover">
            <div className="mute"><MessageSquare size={13} /> {c.title} · {c.ctx.slice(0, 70)}</div>
            <div>{c.t}</div>
          </div>
        </Link>
      )) : <div className="card mute">No comments yet. Tap the comment icon on any card or point.</div>}
    </>
  );
}
