import { useRef } from 'react';
import { Download, Trash2, Upload } from 'lucide-react';
import { useStore } from '../lib/store';

const dayStr = () => new Date().toISOString().slice(0, 10);

export default function Settings() {
  const { state, replaceAll, reset } = useStore();
  const file = useRef<HTMLInputElement>(null);

  const exportData = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
    a.download = `prep-notes-backup-${dayStr()}.json`;
    a.click();
  };
  const importData = async (f?: File) => {
    if (!f) return;
    try {
      const j = JSON.parse(await f.text());
      if (typeof j !== 'object' || (!j.comments && !j.weak)) throw new Error('bad file');
      replaceAll(j);
      alert('Imported.');
    } catch { alert('That file is not a valid backup.'); }
    if (file.current) file.current.value = '';
  };

  return (
    <>
      <h1>Settings</h1>
      <div className="card">
        <b>Backup / move to another device</b>
        <p className="mute">Your weak spots and comments are stored in this browser only. Export to move them to your phone or laptop.</p>
        <button onClick={exportData}><Download size={16} /> Export</button>{' '}
        <button className="alt" onClick={() => file.current?.click()}><Upload size={16} /> Import</button>
        <input ref={file} type="file" accept="application/json" hidden onChange={e => importData(e.target.files?.[0])} />
      </div>
      <div className="card">
        <b>Reset</b>
        <p className="mute">Deletes all weak spots and comments in this browser.</p>
        <button className="bad" onClick={() => { if (confirm('Delete all weak spots and comments?')) reset(); }}><Trash2 size={16} /> Reset everything</button>
      </div>
    </>
  );
}
