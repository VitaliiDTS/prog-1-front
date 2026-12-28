"use client";

import { useEffect, useRef, type ReactNode, type SyntheticEvent } from "react";

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function Modal({ open, title, onClose, children }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (element === null) {
      return;
    }
    if (open && !element.open) {
      element.showModal();
    }
    if (!open && element.open) {
      element.close();
    }
  }, [open]);

  const closeOwn = (event: SyntheticEvent) => {
    if (event.target === dialog.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onClose={closeOwn}
      onClick={closeOwn}
      className="m-auto w-[min(32rem,calc(100vw-2rem))] rounded-[24px] bg-white p-0 text-ink shadow-card backdrop:bg-ink/45"
    >
      {open && (
        <div className="relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 z-10 flex size-9 items-center justify-center rounded-full bg-white text-lg font-bold shadow-flat hover:bg-sand"
          >
            <span aria-hidden="true">×</span>
            <span className="sr-only">Close</span>
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
