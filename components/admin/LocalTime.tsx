"use client";

import { useEffect, useState } from "react";

/** A date and time in the reader's own time zone, which the server can't know. */
export default function LocalTime({ iso, wp = false }: { iso: string; wp?: boolean }) {
  const [text, setText] = useState("");
  useEffect(() => {
    const d = new Date(iso);
    if (wp) {
      // WordPress style: 2026/12/24 at 1:30 pm
      const p = (n: number) => String(n).padStart(2, "0");
      const h = d.getHours() % 12 || 12;
      setText(`${d.getFullYear()}/${p(d.getMonth() + 1)}/${p(d.getDate())} at ${h}:${p(d.getMinutes())} ${d.getHours() < 12 ? "am" : "pm"}`);
    } else {
      setText(d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }));
    }
  }, [iso]);
  return <time dateTime={iso}>{text}</time>;
}
