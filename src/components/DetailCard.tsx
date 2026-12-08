"use client";

import { useRef, type ReactNode } from "react";
import Modal from "@/components/Modal";
import { PlusIcon } from "@/components/Icons";

/**
 * A glowing card that opens a popup with more details when clicked.
 * `face` is what shows on the page; `children` is what shows in the popup.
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

  return (
    <>
      <div className={`glass glow-card group relative h-full cursor-pointer ${className}`}>
        {face}
        {/* invisible button covering the whole card, so the card's text stays normal text */}
        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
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

      <Modal dialogRef={dialogRef} label={label}>
        {children}
      </Modal>
    </>
  );
}
