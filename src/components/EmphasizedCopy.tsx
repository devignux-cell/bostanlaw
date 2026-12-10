import type { EmphasizedText } from "@/types/homepage";

export function EmphasizedCopy({
  children: [before, emphasis, after],
  className,
}: {
  children: EmphasizedText;
  className?: string;
}) {
  return <>{before}<em className={className}>{emphasis}</em>{after}</>;
}
