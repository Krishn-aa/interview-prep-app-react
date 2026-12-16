export interface Point { id: string; text: string }
export interface Puzzle { id: string; title?: string; code: string; output: string; why: string }
export interface QuizItem { q: string; a: string }
export interface Diagram { id: string; src: string; caption?: string; after?: string }
export interface Topic { id: string; title: string; summary?: string[]; points: Point[]; diagrams?: Diagram[]; puzzles?: Puzzle[]; quiz?: QuizItem[] }
export interface TopicMeta { id: string; title: string; file?: string; soon?: boolean }
export interface Track { id: string; title: string; icon?: string; topics: TopicMeta[] }
export interface CheatMeta { id: string; title: string; icon?: string; file?: string; soon?: boolean }
export interface Index { tracks: Track[]; cheatsheets?: CheatMeta[] }

/** One compact cheatsheet card. */
export interface Card {
  id: string; title: string; kind: 'concept' | 'puzzle';
  bullets: string[]; code?: string; output?: string; why?: string; gotcha?: string;
  /** id of the deep-dive note this card links to */
  note?: string;
}
export interface Section { id: string; title: string; icon?: string; cards: Card[] }
export interface Cheatsheet { id: string; title: string; sections: Section[] }

export interface Comment { t: string; at: number; topic: string; title: string; ctx: string; href?: string }
export interface AppState {
  /** card ids flagged as weak spots */
  weak: Record<string, true>;
  comments: Record<string, Comment[]>;
}
