import Link from "next/link";
import { Shield } from "lucide-react";

import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "light" | "dark";
}

export function Logo({ className, variant = "dark" }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2 font-bold tracking-tight", className)}
    >
      <span
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-lg gradient-trust shadow-sm",
          variant === "light" && "bg-white/20"
        )}
      >
        <Shield className="h-4 w-4 text-white" />
      </span>
      <span
        className={cn(
          "text-lg",
          variant === "light" ? "text-white" : "text-foreground"
        )}
      >
        Confia
      </span>
    </Link>
  );
}
