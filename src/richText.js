import React from 'react';

// resume.yaml text uses `code` and [label](url); render them as elements.
export default function richText(text) {
  const parts = [];
  const token = /`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m;
  while ((m = token.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      m[1] ? <code key={m.index}>{m[1]}</code> : <a key={m.index} href={m[3]}>{m[2]}</a>
    );
    last = token.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
