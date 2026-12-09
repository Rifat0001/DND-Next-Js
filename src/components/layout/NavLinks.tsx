"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { mainNav } from "@/data/site";
import { cn, isActivePath } from "@/lib/utils";

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-8">
      {mainNav.map((item) => {
        const isActive = isActivePath(pathname, item.href);

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "border-b-2 py-1.5 text-sm font-medium transition-colors hover:text-ink",
                isActive ? "border-brand text-ink" : "border-transparent text-body",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
