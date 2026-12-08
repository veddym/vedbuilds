"use client";

import type { ReactNode, RefObject } from "react";
import { CloseIcon } from "@/components/Icons";

/**
 * The popup window used across the site. Open it with `ref.current.showModal()`.
 * Closes with the ✕ button, the Esc key, or a click outside the panel.
 * Styles live under "Popup window" in globals.css (centered on laptops, bottom sheet on phones).
 */
export default function Modal({
  dialogRef,
  label,
  children,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  label: string;
  children: ReactNode;
}) {
  const close = () => dialogRef.current?.close();

  return (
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
  );
}
