import { Fragment, type ReactNode } from 'react';

/** Renders `code` and **bold** from note text as React nodes (no HTML injection). */
export function Fmt({ text }: { text: string }) {
  const out: ReactNode[] = [];
  text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((part, i) => {
    if (part.startsWith('`')) out.push(<code key={i}>{part.slice(1, -1)}</code>);
    else if (part.startsWith('**')) out.push(<b key={i}>{part.slice(2, -2)}</b>);
    else out.push(<Fragment key={i}>{part}</Fragment>);
  });
  return <>{out}</>;
}
