import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  as?: "input";
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  as: "textarea";
}

function fieldClassName(error: string | undefined, className: string | undefined) {
  return cn(
    "w-full rounded-xl border bg-white/5 px-4 py-3 text-sm text-white placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-green-400/50",
    error ? "border-red-400/60" : "border-white/10",
    className,
  );
}

export function FormField(props: InputProps | TextareaProps) {
  const { label, error } = props;

  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-navy-200">
        {label}
      </span>
      {props.as === "textarea" ? (
        <TextareaField {...props} />
      ) : (
        <InputField {...props} />
      )}
      {error && <span className="mt-1.5 block text-xs text-red-400">{error}</span>}
    </label>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function InputField({ label, error, as, className, ...rest }: InputProps) {
  return <input className={fieldClassName(error, className)} {...rest} />;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function TextareaField({ label, error, as, className, ...rest }: TextareaProps) {
  return (
    <textarea
      className={cn(fieldClassName(error, className), "min-h-[120px] resize-y")}
      {...rest}
    />
  );
}
