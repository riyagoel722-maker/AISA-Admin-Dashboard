"use client";

import { useState } from "react";
import { DEFAULT_AUTHOR } from "@/lib/types";

const NEW = "__new__";

/** Pick a name used before, or type a new one. Submits as "author_name". */
export default function AuthorField({ names, value }: { names: string[]; value: string }) {
  const [author, setAuthor] = useState(value);
  const [adding, setAdding] = useState(false);
  const options = [...new Set([...names, value])].filter((n) => n && n !== DEFAULT_AUTHOR);

  return (
    <div className="space-y-2">
      <input type="hidden" name="author_name" value={author} />
      <select
        aria-label="Author"
        className="field"
        value={adding ? NEW : author}
        onChange={(e) => {
          const isNew = e.target.value === NEW;
          setAdding(isNew);
          setAuthor(isNew ? "" : e.target.value);
        }}
      >
        <option value="">{DEFAULT_AUTHOR}</option>
        {options.map((n) => <option key={n} value={n}>{n}</option>)}
        <option value={NEW}>+ Add a new name…</option>
      </select>
      {adding && (
        <input
          autoFocus
          aria-label="New author name"
          className="field"
          placeholder="Author name"
          maxLength={80}
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
      )}
      <p className="text-xs" style={{ color: "var(--color-muted)" }}>Shown under the article title.</p>
    </div>
  );
}
