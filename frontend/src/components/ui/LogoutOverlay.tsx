import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Loader2 } from "lucide-react";

// Covers the page while logging out, then fades away to show the home page
const LogoutOverlay = ({ open }: { open: boolean }) => createPortal(
  <AnimatePresence>
    {open && (
      <motion.div
        role="status"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-stone-50"
      >
        <Loader2 className="size-12 animate-spin text-green-700" aria-hidden="true" />
        <p className="text-lg font-medium text-green-900">Logging out…</p>
      </motion.div>
    )}
  </AnimatePresence>,
  document.body
);

export default LogoutOverlay;
