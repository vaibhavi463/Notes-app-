import { useState } from "react";
import { Button } from "@ui/button";
import { cn } from "@lib/utils";
import useMediaQuery from "@ui-hooks/useMediaQuery";

export function AppShell({ children }) {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <div className="h-screen bg-background text-foreground relative overflow-hidden">
      {/* App content */}
      <main className="h-full w-full overflow-hidden">
        {children}
      </main>
    </div>
  );
}
