import { cn } from "@/lib/utils";

type FormFieldProps = {
  label: string;
  name: string;
  placeholder: string;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  required?: boolean;
  multiline?: boolean;
  defaultValue?: string;
  error?: string;
  className?: string;
};

const controlClass =
  "w-full rounded-[5px] border bg-white px-3 py-2.5 text-sm text-ink placeholder:text-body/50 focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none";

export default function FormField({
  label,
  name,
  placeholder,
  type = "text",
  autoComplete,
  required,
  multiline,
  defaultValue,
  error,
  className,
}: FormFieldProps) {
  const errorId = `${name}-error`;

  const sharedProps = {
    id: name,
    name,
    placeholder,
    required,
    defaultValue,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    className: cn(controlClass, error ? "border-red-500" : "border-[#d9dfe5]"),
  };

  return (
    <div className={className}>
      <label
        htmlFor={name}
        className="mb-1.5 block font-mono text-[10px] tracking-[1.5px] text-body uppercase"
      >
        {label}
      </label>

      {multiline ? (
        <textarea
          {...sharedProps}
          rows={4}
          className={cn(sharedProps.className, "resize-y")}
        />
      ) : (
        <input {...sharedProps} type={type} autoComplete={autoComplete} />
      )}

      {error && (
        <p id={errorId} className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
