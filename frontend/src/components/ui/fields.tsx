import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & { label: ReactNode; hint?: ReactNode };

export const TextField = ({ label, hint, className = "", ...input }: TextFieldProps) => {
  const id = useId();
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="field-label">{label}</label>
      <input id={id} aria-describedby={hint ? `${id}-hint` : undefined} className={`field ${className}`} {...input} />
      {hint && <p id={`${id}-hint`} className="mt-1.5 text-sm text-stone-600">{hint}</p>}
    </div>
  );
};

type PasswordFieldProps = Omit<TextFieldProps, "type"> & { hidden: boolean; onToggle: () => void };

export const PasswordField = ({ label, hint, hidden, onToggle, ...input }: PasswordFieldProps) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      <div className="relative">
        <input id={id} type={hidden ? "password" : "text"} spellCheck={false} autoCapitalize="none"
          aria-describedby={hint ? `${id}-hint` : undefined} className="field pr-13" {...input} />
        <button type="button" onClick={onToggle} aria-label={hidden ? "Show password" : "Hide password"}
          className="icon-btn absolute right-1 top-1">
          {hidden ? <EyeOff className="size-5" aria-hidden="true" /> : <Eye className="size-5" aria-hidden="true" />}
        </button>
      </div>
      {hint && <p id={`${id}-hint`} className="mt-1.5 text-sm text-stone-600">{hint}</p>}
    </div>
  );
};

export const PASSWORD_HINT =
  "Use at least 8 characters, with an uppercase letter, a lowercase letter, a number and a special character.";
