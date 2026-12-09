import Link from "next/link";

import { buttonStyles, type ButtonVariant } from "./button-styles";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  onClick?: () => void;
};

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  onClick,
}: ButtonLinkProps) {
  return (
    <Link href={href} onClick={onClick} className={buttonStyles(variant, className)}>
      {children}
    </Link>
  );
}
