import { useState } from 'react';
import { MessageSquarePlus, X } from 'lucide-react';
import { useStore } from '../lib/store';

interface Props { itemKey: string; topicId: string; topicTitle: string; ctx: string; href?: string }

/** The comment button, the editor and the saved comments for one point, puzzle or card. */
export default function Comments({ itemKey, topicId, topicTitle, ctx, href }: Props) {
  const { state, addComment, deleteComment } = useStore();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const list = state.comments[itemKey] || [];
  const save = () => {
    const t = text.trim();
    if (t) addComment(itemKey, { t, at: Date.now(), topic: topicId, title: topicTitle, ctx, href });
    setText(''); setOpen(false);
  };
  return (
    <>
      <button className={'nm' + (list.length ? ' has' : '')} title="Add comment" onClick={() => setOpen(o => !o)}>
        <MessageSquarePlus size={16} />{list.length > 0 && <small>{list.length}</small>}
      </button>
      {list.map((c, i) => (
        <div className="cm" key={c.at + '-' + i}>
          <button className="nm" title="Delete" onClick={() => deleteComment(itemKey, i)}><X size={14} /></button>
          {c.t}
        </div>
      ))}
      {open && (
        <div className="cm-edit">
          <textarea rows={2} autoFocus placeholder="Your comment…" value={text} onChange={e => setText(e.target.value)} />
          <button className="sm" onClick={save}>Save</button>{' '}
          <button className="sm alt" onClick={() => { setText(''); setOpen(false); }}>Cancel</button>
        </div>
      )}
    </>
  );
}
