"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { useMounted } from "@/lib/hooks/useMounted";
import { cn } from "@/lib/utils";

export default function ThemeSwitcher({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) return <div className="w-9 h-9" />;

  return (
    <Button
      size="icon"
      variant="ghost"
      icon={
        resolvedTheme !== "light" ? (
          <Sun className="w-5 h-5" />
        ) : (
          <Moon className="w-5 h-5" />
        )
      }
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label={`Switch to ${
        resolvedTheme === "dark" ? "light" : "dark"
      } mode`}
      className={cn(
        "p-0 rounded-lg transition-all duration-150 cursor-pointer text-fg-muted hover:text-fg-primary hover:bg-secondary/15",
        className
      )}
    />
  );
}
