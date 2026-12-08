"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon, MailIcon } from "@/components/Icons";

/** "Email me" + "Copy email". The address is only put together when someone clicks,
 *  so it never appears as plain text in the page for spam bots to find. */
export default function EmailButtons({ user, domain }: { user: string; domain: string }) {
  const [copied, setCopied] = useState(false);
  const address = () => `${user}@${domain}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${address()}`;
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <button onClick={() => (window.location.href = `mailto:${address()}`)} className="btn btn-primary">
        <MailIcon /> Email me
      </button>
      <button onClick={copy} className="btn btn-ghost" aria-live="polite">
        {copied ? (
          <>
            <CheckIcon className="h-4 w-4 text-accent" /> Copied!
          </>
        ) : (
          <>
            <CopyIcon className="h-4 w-4" /> Copy email
          </>
        )}
      </button>
    </div>
  );
}
