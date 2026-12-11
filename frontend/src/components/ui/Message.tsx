import type { ReactNode } from "react";

// Inline result of a form: what went wrong, or that it worked
const Message = ({ tone, children }: { tone: "error" | "success"; children: ReactNode }) => (
  <p
    role={tone === "error" ? "alert" : "status"}
    className={`rounded-xl border px-4 py-2.5 text-sm ${tone === "error"
      ? "border-red-800/40 bg-red-100 text-red-800"
      : "border-green-800/40 bg-green-100 text-green-800"}`}
  >
    {children}
  </p>
);

export default Message;
