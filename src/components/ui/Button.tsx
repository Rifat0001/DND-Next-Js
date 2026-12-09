import { cn } from "@/lib/utils";

import { buttonStyles, type ButtonVariant } from "./button-styles";

type ButtonProps = React.ComponentProps<"button"> & {
  variant?: ButtonVariant;
};

export default function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles(
        variant,
        cn("disabled:cursor-not-allowed disabled:opacity-70", className),
      )}
      {...props}
    />
  );
}
