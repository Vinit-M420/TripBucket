import { MemoizedPlusCircle } from "../../assets/pluscircle";

// Floating button that shows its label on hover or keyboard focus
const AddButton = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    className="group fixed bottom-6 right-5 z-40 flex h-14 items-center rounded-3xl bg-green-800 px-4 text-white
               shadow-lg transition-colors duration-200 hover:bg-green-700 md:right-10 lg:right-15"
  >
    <MemoizedPlusCircle />
    <span className="max-w-0 overflow-hidden whitespace-nowrap text-lg opacity-0 transition-[max-width,opacity]
                     duration-300 group-hover:max-w-40 group-hover:opacity-100
                     group-focus-visible:max-w-40 group-focus-visible:opacity-100">
      <span className="pl-2">{label}</span>
    </span>
  </button>
);

export default AddButton;
