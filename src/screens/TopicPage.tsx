import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Code2, Eye, HelpCircle, ListChecks, Zap } from 'lucide-react';
import { assetUrl, flatten, getIndex, getTopic, useAsync } from '../lib/data';
import { Fmt } from '../lib/format';
import Code from './Code';
import Comments from './Comments';

export default function TopicPage() {
  const { id = '' } = useParams();
  const data = useAsync(async () => {
    const meta = flatten(await getIndex()).find(t => t.id === id);
    return meta ? { meta, topic: await getTopic(meta.file) } : null;
  }, [id]);

  if (data === undefined) return <p className="mute">Loading…</p>;
  if (data === null) return <p>Topic not found. <Link to="/library">Back to Library</Link></p>;
  const { meta, topic } = data;

  return (
    <article className="topic-page">
      <Link className="back" to="/library"><ArrowLeft size={16} /> Library</Link>
      <div className="topic-head">
        <small className="eyebrow">{meta.track}</small>
        <h1>{topic.title}</h1>
      </div>

      {!!topic.summary?.length && (
        <div className="tldr">
          <h3><Zap size={16} /> In short</h3>
          <ul>{topic.summary.map((s, i) => <li key={i}><Fmt text={s} /></li>)}</ul>
        </div>
      )}

      <h2><ListChecks size={18} /> Key points</h2>
      <ul className="pts">
        {topic.points.map(p => (
          <li key={p.id}>
            <div><Fmt text={p.text} />{' '}<Comments itemKey={`${id}:${p.id}`} topicId={id} topicTitle={topic.title} ctx={p.text} /></div>
            {topic.diagrams?.filter(d => d.after === p.id).map(d => (
              <figure key={d.id}><img src={assetUrl(d.src)} alt={d.caption || 'Diagram'} loading="lazy" />{d.caption && <figcaption>{d.caption}</figcaption>}</figure>
            ))}
          </li>
        ))}
      </ul>

      {!!topic.puzzles?.length && <h2><Code2 size={18} /> Predict the output</h2>}
      {topic.puzzles?.map((z, i) => (
        <div className="card puzzle" key={z.id}>
          <b>{i + 1}. {z.title || 'Puzzle'}</b>
          <Code code={z.code} />
          <details>
            <summary><Eye size={15} /> Reveal answer</summary>
            <pre className="out"><code>{z.output}</code></pre>
            <div className="why"><Fmt text={z.why} /></div>
          </details>
          <Comments itemKey={`${id}:${z.id}`} topicId={id} topicTitle={topic.title} ctx={`Puzzle ${i + 1}: ${z.title || ''}`} />
        </div>
      ))}

      {!!topic.quiz?.length && (
        <>
          <h2><HelpCircle size={18} /> Quick check</h2>
          {topic.quiz.map((q, i) => (
            <details className="card qa" key={i}>
              <summary><Fmt text={q.q} /></summary>
              <div className="why"><Fmt text={q.a} /></div>
            </details>
          ))}
        </>
      )}
    </article>
  );
}
