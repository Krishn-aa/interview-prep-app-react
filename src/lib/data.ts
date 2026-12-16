import { useEffect, useState } from 'react';
import type { Card, Cheatsheet, Index, Section, Topic, TopicMeta } from './types';

const base = import.meta.env.BASE_URL;
const cache = new Map<string, Promise<any>>();
function getJSON<T>(path: string): Promise<T> {
  if (!cache.has(path)) {
    const p = fetch(base + path).then(r => { if (!r.ok) throw new Error(path); return r.json(); });
    p.catch(() => cache.delete(path));
    cache.set(path, p);
  }
  return cache.get(path)!;
}
export const getIndex = () => getJSON<Index>('data/index.json');
export const getTopic = (file: string) => getJSON<Topic>('data/' + file);
export const getCheatsheet = (file: string) => getJSON<Cheatsheet>('data/' + file);
export const assetUrl = (path: string) => base + 'data/' + path;

export type FlatTopic = TopicMeta & { file: string; track: string };
export const flatten = (ix: Index): FlatTopic[] =>
  ix.tracks.flatMap(t => t.topics.filter(p => !p.soon && p.file).map(p => ({ ...p, file: p.file as string, track: t.title })));

export type FlatCard = Card & { sectionId: string; sectionTitle: string; trackId: string; trackTitle: string };
export const flatCards = (cs: Cheatsheet): FlatCard[] =>
  cs.sections.flatMap((s: Section) => s.cards.map(c => ({ ...c, sectionId: s.id, sectionTitle: s.title, trackId: cs.id, trackTitle: cs.title })));

/** Every available cheatsheet, loaded once. */
export async function getAllCheatsheets(): Promise<Cheatsheet[]> {
  const ix = await getIndex();
  return Promise.all((ix.cheatsheets || []).filter(c => !c.soon && c.file).map(c => getCheatsheet(c.file as string)));
}
export const getAllCards = async (): Promise<FlatCard[]> => (await getAllCheatsheets()).flatMap(flatCards);

/** Loads a value once; returns undefined while loading and null on error. */
export function useAsync<T>(fn: () => Promise<T>, deps: unknown[]): T | undefined | null {
  const [v, setV] = useState<T | undefined | null>(undefined);
  useEffect(() => {
    let live = true;
    setV(undefined);
    fn().then(x => live && setV(x)).catch(() => live && setV(null));
    return () => { live = false; };
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
  return v;
}
