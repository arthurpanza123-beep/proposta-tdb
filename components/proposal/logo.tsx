import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-marker leading-none tracking-tight text-foreground select-none",
        className,
      )}
      aria-label="TDB — Turma do Bairro"
    >
      TDB
    </span>
  )
}
