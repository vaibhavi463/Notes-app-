import { ThemeToggle } from "../theme";
import { Link } from "react-router-dom";
import { FileText } from "lucide-react";
import { Button } from "@ui/button";

export function PublicShell({ children }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2 font-semibold text-lg hover:opacity-80 transition-opacity">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <span>Notes</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <Button asChild variant="ghost" size="sm">
              <Link to="/login">Sign in</Link>
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        {children}
      </main>
      
      {/* Footer */}
      <footer className="relative border-t py-6 px-4 overflow-hidden">
        {/* <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" /> */}
        {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(var(--primary-rgb,59,130,246),0.05),transparent_50%)]" /> */}
        <div className="container relative text-center text-sm text-muted-foreground">
          <p>Built with React, Firebase & Tiptap</p>
        </div>
      </footer>
    </div>
  );
}
