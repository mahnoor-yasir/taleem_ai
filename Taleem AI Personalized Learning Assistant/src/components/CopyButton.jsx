import { useState } from 'react';

// Builds plain text from a title and a list of sections. A section is either a
// string or a [heading, string | string[]] pair.
export function toText(title, sections) {
  const out = [title, ''];
  for (const s of sections) {
    if (typeof s === 'string') out.push(s, '');
    else {
      const [heading, body] = s;
      out.push(`${heading}:`);
      if (Array.isArray(body)) body.forEach((b) => out.push(`- ${typeof b === 'string' ? b : `${b.term}: ${b.meaning}`}`));
      else out.push(body);
      out.push('');
    }
  }
  return out.join('\n').trim();
}

export function CopyButton({ text }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      setDone(false);
    }
  }
  return (
    <button type="button" className="ghost" onClick={copy}>
      {done ? 'Copied' : 'Copy as text'}
    </button>
  );
}
