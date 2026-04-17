"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  const isLight = mounted && resolvedTheme === "light";

  return (
    <Button
      variant="outline"
      size="icon"
      aria-label={isLight ? "Passer en mode sombre" : "Passer en mode clair"}
      onClick={() => setTheme(isLight ? "dark" : "light")}
      className="relative overflow-hidden"
    >
      <Sun
        className={`h-4 w-4 transition-all ${
          isLight ? "rotate-0 scale-100" : "-rotate-90 scale-0"
        }`}
      />
      <Moon
        className={`absolute h-4 w-4 transition-all ${
          isLight ? "rotate-90 scale-0" : "rotate-0 scale-100"
        }`}
      />
    </Button>
  );
}
