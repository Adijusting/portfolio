import { useEffect, useRef, useState } from "react";
import { links } from "../data/portfolio";

/**
 * Copies the e-mail address. Needed because `mailto:` dies when no mail handler
 * is registered and Gmail compose sends signed-out visitors to a sign-in page.
 */
export default function CopyEmailButton({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      if (!navigator.clipboard) throw new Error("clipboard unavailable");
      await navigator.clipboard.writeText(links.email);
    } catch {
      // Fallback for browsers/contexts without the async clipboard API.
      const field = document.createElement("textarea");
      field.value = links.email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.top = "-1000px";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      <button
        type="button"
        className={`btn btn-secondary ${className ?? ""}`}
        onClick={copy}
        aria-label={`Copy e-mail address ${links.email}`}
      >
        {copied ? "Copied" : "Copy email"}
      </button>
      <span role="status" aria-live="polite" className="visually-hidden">
        {copied ? "E-mail address copied to clipboard" : ""}
      </span>
    </>
  );
}
