import { Button } from "@ui/button";
import { Link } from "react-router-dom";
import { FileText, Cloud, Zap, Lock, CheckCircle2 } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center space-y-6 mb-16 px-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
          <FileText className="h-8 w-8 text-primary" />
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
          Your thoughts,
          <br />
          <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            beautifully organized
          </span>
        </h1>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          A modern note-taking experience with real-time sync,
          rich formatting, and seamless organization.
        </p>

        <div className="flex gap-4 justify-center pt-4">
          <Button asChild size="lg" className="text-base px-8">
            <Link to="/login">Get Started</Link>
          </Button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
        <FeatureCard
          icon={<Zap className="h-5 w-5" />}
          title="Lightning Fast"
          description="Instant saves with smart debouncing. Your notes are always up to date."
        />
        <FeatureCard
          icon={<Cloud className="h-5 w-5" />}
          title="Cloud Sync"
          description="Access your notes from anywhere. Powered by Firebase for reliable real-time sync."
        />
        <FeatureCard
          icon={<FileText className="h-5 w-5" />}
          title="Rich Formatting"
          description="Bold, italic, lists, headings, and more. Express yourself with powerful editing tools."
        />
        <FeatureCard
          icon={<CheckCircle2 className="h-5 w-5" />}
          title="Task Lists"
          description="Stay organized with interactive checkboxes and to-do lists built right in."
        />
        <FeatureCard
          icon={<Lock className="h-5 w-5" />}
          title="Secure & Private"
          description="Your notes are encrypted and stored securely. Sign in with Google for easy access."
        />
        <FeatureCard
          icon={<FileText className="h-5 w-5" />}
          title="Smart Organization"
          description="Auto-titling, quick search, and intuitive sidebar keep everything at your fingertips."
        />
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="group relative rounded-xl border bg-card p-6 hover:shadow-lg transition-all duration-200">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/15 transition-colors">
          {icon}
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold text-base">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
