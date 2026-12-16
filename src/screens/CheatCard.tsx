import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, BookOpen, Eye, Star } from 'lucide-react';
import { Fmt } from '../lib/format';
import { useStore } from '../lib/store';
import type { Card } from '../lib/types';
import Code from './Code';
import Comments from './Comments';

interface Props {
  card: Card;
  trackId: string;
  /** Hide every answer until clicked (self-test mode). */
  hide?: boolean;
  /** Small label above the title (used outside the cheatsheet page). */
  sectionLabel?: string;
}

export default function CheatCard({ card, trackId, hide, sectionLabel }: Props) {
  const { isWeak, toggleWeak } = useStore();
  const [shown, setShown] = useState(false);
  const weak = isWeak(card.id);
  const isPuzzle = card.kind === 'puzzle';
  const covered = !!card.output && (hide || isPuzzle) && !shown;
  const href = `/cheatsheet/${trackId}/${card.id}`;

  return (
    <article id={`card-${card.id}`} className={`cc ${isPuzzle ? 'puzzle' : ''} ${weak ? 'weak' : ''}`}>
      <header>
        <div>
          {sectionLabel && <small className="eyebrow">{sectionLabel}</small>}
          <h3>{card.title}</h3>
        </div>
        <div className="cc-actions">
          {isPuzzle && <span className="tag">output</span>}
          <button className={'star' + (weak ? ' on' : '')} title={weak ? 'Remove from weak spots' : 'Flag as weak spot'} onClick={() => toggleWeak(card.id)}>
            <Star size={17} fill={weak ? 'currentColor' : 'none'} />
          </button>
        </div>
      </header>

      {card.bullets.length > 0 && <ul className="bul">{card.bullets.map((b, i) => <li key={i}><Fmt text={b} /></li>)}</ul>}

      {card.code && (
        <div className="cc-code">
          <Code code={card.code} />
          <div className="cc-out">
            <div className="lbl">Output</div>
            {covered
              ? <button className="reveal" onClick={() => setShown(true)}><Eye size={15} /> {isPuzzle ? 'Reveal output' : 'Show output'}</button>
              : <pre>{card.output}</pre>}
          </div>
        </div>
      )}

      {card.why && !covered && <p className="why"><b>Why:</b> <Fmt text={card.why} /></p>}
      {card.gotcha && <p className="gotcha"><AlertTriangle size={15} /><span><Fmt text={card.gotcha} /></span></p>}

      <footer>
        {card.note && <Link className="deep" to={`/topic/${card.note}`}><BookOpen size={14} /> Deep dive</Link>}
        <Comments itemKey={`cs:${card.id}`} topicId={card.id} topicTitle={card.title} ctx={`Cheatsheet: ${card.title}`} href={href} />
      </footer>
    </article>
  );
}
