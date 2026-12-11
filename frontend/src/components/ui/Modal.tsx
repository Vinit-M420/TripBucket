import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

type ModalProps = {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
};

// Native <dialog>: traps focus, closes on Escape and gives focus back when it closes
const Modal = ({ title, subtitle, onClose, children }: ModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.documentElement.style.overflow = previousOverflow;
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      className="m-auto w-[calc(100%-2rem)] max-w-lg max-h-[90dvh] overflow-y-auto overscroll-contain
                 rounded-2xl border-2 border-green-800 bg-stone-50 p-5 md:p-7 text-stone-900 shadow-xl
                 backdrop:bg-black/40 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <h2 id={titleId} className="text-2xl md:text-3xl font-semibold text-green-950">{title}</h2>
          {subtitle && <p className="mt-1 text-green-800">{subtitle}</p>}
        </div>
        <button type="button" aria-label="Close" onClick={onClose} className="icon-btn -mt-1 -mr-2">
          <X className="size-6" aria-hidden="true" />
        </button>
      </div>
      {children}
    </dialog>,
    document.body
  );
};

export default Modal;
