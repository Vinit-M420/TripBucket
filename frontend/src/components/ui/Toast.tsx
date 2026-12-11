import type { ReactNode } from "react";
import { Info, X } from "lucide-react";

const Toast = ({ children, onClose }: { children: ReactNode; onClose: () => void }) => (
  <div
    role="status"
    className="fixed inset-x-0 bottom-6 z-50 mx-auto flex w-fit max-w-[calc(100%-2.5rem)] items-center gap-3
               rounded-xl border border-green-300 bg-green-50 py-1.5 pl-4 pr-1.5 text-sm font-medium
               text-green-800 shadow-lg"
  >
    <Info className="size-4 shrink-0" aria-hidden="true" />
    <span>{children}</span>
    <button type="button" aria-label="Dismiss" onClick={onClose} className="icon-btn size-9">
      <X className="size-4" aria-hidden="true" />
    </button>
  </div>
);

export default Toast;
