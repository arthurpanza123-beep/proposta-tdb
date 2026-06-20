import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src="/images/tdb-logo.png"
      alt="TDB — Turma do Bairro"
      className={cn("inline-block w-auto select-none", className)}
    />
  )
}
