import { Loader2 } from "lucide-react";

const PageLoader = ({ label }: { label: string }) => (
  <div role="status" className="flex min-h-[calc(100dvh-80px)] flex-col items-center justify-center gap-4 px-5 pb-20">
    <Loader2 className="size-12 animate-spin text-green-700" aria-hidden="true" />
    <p className="text-lg font-medium text-green-900">{label}</p>
  </div>
);

export default PageLoader;
