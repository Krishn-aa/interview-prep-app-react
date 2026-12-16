import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { AppState, Comment } from './types';

const KEY = 'ipn.state.v1';

const empty = (): AppState => ({ weak: {}, comments: {} });
function load(): AppState {
  try {
    const j = JSON.parse(localStorage.getItem(KEY) || '{}');
    return { weak: j.weak || {}, comments: j.comments || {} };
  } catch { return empty(); }
}

interface Store {
  state: AppState;
  isWeak: (id: string) => boolean;
  toggleWeak: (id: string) => void;
  weakCount: number;
  addComment: (key: string, c: Comment) => void;
  deleteComment: (key: string, i: number) => void;
  replaceAll: (s: Partial<AppState>) => void;
  reset: () => void;
}
const Ctx = createContext<Store>(null as unknown as Store);
export const useStore = () => useContext(Ctx);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(load);
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(state)); }, [state]);

  const value = useMemo<Store>(() => ({
    state,
    isWeak: id => !!state.weak[id],
    weakCount: Object.keys(state.weak).length,
    toggleWeak: id => setState(prev => {
      const weak = { ...prev.weak };
      if (weak[id]) delete weak[id]; else weak[id] = true;
      return { ...prev, weak };
    }),
    addComment: (key, c) => setState(prev => ({ ...prev, comments: { ...prev.comments, [key]: [...(prev.comments[key] || []), c] } })),
    deleteComment: (key, i) => setState(prev => {
      const list = (prev.comments[key] || []).filter((_, j) => j !== i);
      const comments = { ...prev.comments };
      if (list.length) comments[key] = list; else delete comments[key];
      return { ...prev, comments };
    }),
    replaceAll: s => setState({ weak: s.weak || {}, comments: s.comments || {} }),
    reset: () => setState(empty()),
  }), [state]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
