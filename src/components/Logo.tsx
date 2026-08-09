import { Link } from "@tanstack/react-router";
import { Shield } from "lucide-react";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-cyber">
        <Shield className="size-5 text-primary-foreground" />
      </span>
      {!compact && (
        <span className="font-display text-lg font-semibold tracking-tight">
          Cyber<span className="text-gradient">Verse</span>
        </span>
      )}
    </Link>
  );
}
