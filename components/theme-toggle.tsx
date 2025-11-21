"use client";

import * as React from "react";
import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  // Avoid hydration mismatch
  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center gap-1 bg-muted/50 rounded-lg p-1 border border-border">
        <Button variant="ghost" size="icon" className="h-8 w-8" disabled>
          <Sun className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1 bg-muted/50 rounded-lg p-1 border border-border">
      <Button
        variant={theme === "light" ? "default" : "ghost"}
        size="icon"
        className={`h-8 w-8 transition-all ${
          theme === "light"
            ? "bg-primary text-primary-foreground shadow-md scale-105"
            : "hover:bg-muted"
        }`}
        onClick={() => setTheme("light")}
        title="Light mode"
      >
        <Sun className="h-4 w-4" />
      </Button>
      <Button
        variant={theme === "dark" ? "default" : "ghost"}
        size="icon"
        className={`h-8 w-8 transition-all ${
          theme === "dark"
            ? "bg-primary text-primary-foreground shadow-md scale-105"
            : "hover:bg-muted"
        }`}
        onClick={() => setTheme("dark")}
        title="Dark mode"
      >
        <Moon className="h-4 w-4" />
      </Button>
      <Button
        variant={theme === "system" ? "default" : "ghost"}
        size="icon"
        className={`h-8 w-8 transition-all ${
          theme === "system"
            ? "bg-primary text-primary-foreground shadow-md scale-105"
            : "hover:bg-muted"
        }`}
        onClick={() => setTheme("system")}
        title="System theme"
      >
        <Monitor className="h-4 w-4" />
      </Button>
    </div>
  );
}
