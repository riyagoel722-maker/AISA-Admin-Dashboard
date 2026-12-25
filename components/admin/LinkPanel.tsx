"use client";

import { useState } from "react";

/** What the writer was pointing at when they pressed the link button. */
export interface LinkTarget {
  range: Range;
  /** The existing link being edited, if any. */
  anchor: HTMLAnchorElement | null;
  selectedText: string;
}

export function findLinkTarget(editor: HTMLElement): LinkTarget {
  const selection = window.getSelection();
  let range: Range;
  if (selection?.rangeCount && editor.contains(selection.getRangeAt(0).commonAncestorContainer)) {
    range = selection.getRangeAt(0).cloneRange();
  } else {
    // The cursor was never placed in the article: add to the end of it
    range = document.createRange();
    range.selectNodeContents(editor.lastElementChild ?? editor);
    range.collapse(false);
  }

  const node = range.commonAncestorContainer;
  const inside = (node instanceof Element ? node : node.parentElement)?.closest("a") ?? null;
  const selectedText = range.toString().trim();
  // Selecting a whole link can put the ends of the selection just outside it
  const covered = [...editor.querySelectorAll("a")].filter((a) => range.intersectsNode(a) && a.textContent?.trim() === selectedText);
  const anchor = inside && editor.contains(inside) ? inside : (selectedText && covered[0]) || null;
  return { range, anchor, selectedText: anchor?.textContent?.trim() || selectedText };
}

/** A usable link address, or null. Plain domains get https:// in front. */
function cleanUrl(input: string): string | null {
  const url = input.trim();
  if (!url || /\s/.test(url)) return null;
  if (/^(https?:\/\/|mailto:|tel:)./i.test(url) || /^[/#]/.test(url)) return url;
  if (/^[a-z][a-z0-9+.-]*:(?!\d)/i.test(url)) return null; // javascript: and the like
  return url.includes(".") ? `https://${url}` : null;
}

/** "Dofollow" is not an attribute: it is a link without nofollow. Other rel values are kept. */
function setNofollow(a: HTMLAnchorElement, nofollow: boolean) {
  a.relList.remove("nofollow", "dofollow");
  if (nofollow) a.relList.add("nofollow");
  if (!a.rel.trim()) a.removeAttribute("rel");
}

function select(editor: HTMLElement, range: Range) {
  editor.focus();
  const selection = window.getSelection()!;
  selection.removeAllRanges();
  selection.addRange(range);
  return selection;
}

export default function LinkPanel({ editor, target, onClose, onChange }: {
  editor: HTMLElement;
  target: LinkTarget;
  onClose: () => void;
  onChange: () => void;
}) {
  const { anchor, range, selectedText } = target;
  const [url, setUrl] = useState(anchor?.getAttribute("href") ?? "");
  const [text, setText] = useState("");
  const [nofollow, setNofollowChoice] = useState(anchor?.relList.contains("nofollow") ?? false);
  const [error, setError] = useState("");

  function apply() {
    const href = cleanUrl(url);
    if (!href) return setError("Enter a full link, such as https://example.com or /blog/my-article.");

    if (anchor) {
      anchor.setAttribute("href", href);
      setNofollow(anchor, nofollow);
      editor.focus();
    } else if (selectedText) {
      const selection = select(editor, range);
      document.execCommand("createLink", false, href);
      // Text across several paragraphs becomes one link in each
      editor.querySelectorAll("a").forEach((a) => {
        if (selection.containsNode(a, true) && a.getAttribute("href") === href) setNofollow(a, nofollow);
      });
    } else {
      const a = document.createElement("a");
      a.setAttribute("href", href);
      a.textContent = text.trim() || href;
      setNofollow(a, nofollow);
      select(editor, range);
      document.execCommand("insertHTML", false, a.outerHTML);
    }
    onChange();
    onClose();
  }

  function remove() {
    const whole = document.createRange();
    whole.selectNodeContents(anchor!);
    select(editor, whole);
    document.execCommand("unlink");
    onChange();
    onClose();
  }

  return (
    <div
      role="group"
      aria-label="Link settings"
      className="p-3 border-b space-y-3"
      style={{ background: "var(--color-canvas-2)" }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
        if (e.key === "Enter" && e.target instanceof HTMLInputElement) {
          e.preventDefault(); // Enter would otherwise save the post
          apply();
        }
      }}
    >
      {selectedText ? (
        <p className="text-xs truncate" style={{ color: "var(--color-muted)" }}>
          {anchor ? "Editing the link on" : "Linking"}: <strong>{selectedText}</strong>
        </p>
      ) : !anchor && (
        <div>
          <label className="label" htmlFor="link-text">Link text</label>
          <input id="link-text" className="field" value={text} onChange={(e) => setText(e.target.value)}
            placeholder="The words readers will click" />
        </div>
      )}
      <div>
        <label className="label" htmlFor="link-url">Link address</label>
        <input id="link-url" className="field" autoFocus value={url} aria-invalid={!!error}
          onChange={(e) => { setUrl(e.target.value); setError(""); }}
          placeholder="https://example.com or /blog/my-article" />
        {error && <p role="alert" className="text-xs mt-1" style={{ color: "var(--color-danger)" }}>{error}</p>}
      </div>
      <fieldset>
        <legend className="label">Link type</legend>
        <label className="flex items-center gap-2 text-sm">
          <input type="radio" checked={!nofollow} onChange={() => setNofollowChoice(false)} />
          Dofollow: for your own pages and sites you trust
        </label>
        <label className="flex items-center gap-2 text-sm mt-1">
          <input type="radio" checked={nofollow} onChange={() => setNofollowChoice(true)} />
          Nofollow: for sites you don&apos;t want to vouch for
        </label>
      </fieldset>
      <div className="flex gap-2">
        <button type="button" className="btn btn-primary" onClick={apply}>{anchor ? "Update link" : "Add link"}</button>
        <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
        {anchor && (
          <button type="button" className="btn" style={{ color: "var(--color-danger)" }} onClick={remove}>Remove link</button>
        )}
      </div>
    </div>
  );
}
