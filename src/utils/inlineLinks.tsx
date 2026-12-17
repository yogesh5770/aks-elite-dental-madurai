import React from 'react';
import { Link } from 'react-router-dom';

export interface InlineLinkRule {
  phrase: string;
  to: string;
}

/**
 * Replaces the first unmatched inline phrase in a paragraph with a router Link,
 * updating usedPhrases so each target phrase is linked at most once per page.
 */
export function renderParagraphWithLinks(
  text: string,
  inlineLinks?: InlineLinkRule[],
  usedPhrases?: Set<string>
): React.ReactNode {
  if (!inlineLinks || inlineLinks.length === 0) return text;
  for (const { phrase, to } of inlineLinks) {
    const key = phrase.toLowerCase();
    if (usedPhrases?.has(key)) continue;
    const idx = text.toLowerCase().indexOf(key);
    if (idx !== -1) {
      usedPhrases?.add(key);
      const before = text.slice(0, idx);
      const match = text.slice(idx, idx + phrase.length);
      const after = text.slice(idx + phrase.length);
      return (
        <>
          {before}
          <Link
            to={to}
            className="text-emerald-800 font-semibold underline decoration-emerald-600/50 underline-offset-2 hover:text-emerald-950"
          >
            {match}
          </Link>
          {after}
        </>
      );
    }
  }
  return text;
}
