import { cn } from "@/lib/utils";

type SubtitleProps = {
  children: React.ReactNode;
  withLine?: boolean;
  className?: string;
};

export default function Subtitle({
  children,
  withLine = false,
  className,
}: SubtitleProps) {
  return (
    <p
      className={cn(
        "font-mono text-[11px] font-medium tracking-[2px] text-brand uppercase",
        withLine && "flex items-center gap-3",
        className,
      )}
    >
      {withLine && <span aria-hidden className="h-px w-6 bg-current" />}
      {children}
    </p>
  );
}
