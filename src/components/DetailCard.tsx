"use client";

import { useRef, type ReactNode } from "react";
import { CloseIcon, PlusIcon } from "@/components/Icons";

/**
 * A glowing card that opens a popup with more details when clicked.
 * - `face` is what shows on the page; `children` is what shows in the popup.
 * - Closes with the ✕ button, the Esc key, or a click outside the popup.
 * - On phones the popup slides up from the bottom instead (see .modal in globals.css).
 */
export default function DetailCard({
  face,
  label,
  className = "",
  children,
}: {
  face: ReactNode;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <>
      <div className={`glass glow-card group relative h-full cursor-pointer ${className}`}>
        {face}
        {/* invisible button covering the whole card, so the card's text stays normal text */}
        <button
          type="button"
          onClick={open}
          aria-haspopup="dialog"
          aria-label={`More about ${label}`}
          className="absolute inset-0 z-10 cursor-pointer rounded-[inherit] focus-visible:outline-offset-4"
        />
        <span
          aria-hidden
          className="absolute top-4 right-4 grid h-8 w-8 place-items-center rounded-full border border-line text-faint transition group-hover:border-accent/50 group-hover:text-accent group-hover:shadow-[0_0_14px_rgba(167,139,250,0.35)]"
        >
          <PlusIcon className="h-4 w-4" />
        </span>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={label}
        className="modal"
        // a click on the dimmed area around the popup lands on the <dialog> itself
        onClick={(e) => e.target === dialogRef.current && close()}
      >
        <div className="modal-panel">
          <span aria-hidden className="mx-auto mb-4 block h-1.5 w-10 rounded-full bg-white/15 sm:hidden" />
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:border-accent/50 hover:text-text hover:shadow-[0_0_14px_rgba(167,139,250,0.35)]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
          {children}
        </div>
      </dialog>
    </>
  );
}
