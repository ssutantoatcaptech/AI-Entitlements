"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, Shield } from "lucide-react";

export function Header() {
  return (
    <header className="flex h-14 items-center border-b border-border px-6">
      <div className="flex items-center gap-2">
        <Shield className="h-5 w-5 text-primary" />
        <span className="text-sm font-semibold uppercase tracking-wider text-foreground">
          AI Entitlements Engine
        </span>
      </div>
      <nav className="ml-8 flex gap-4">
        <Link
          href="/"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          Home
        </Link>
        <Link
          href="/request"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          New Request
        </Link>
        <Link
          href="/dashboard"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          Dashboard
        </Link>
      </nav>
    </header>
  );
}

export function DebugPanel() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-border bg-slate-900/50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-center gap-2 px-4 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <span className="font-medium uppercase tracking-widest">
          Debug Panel
        </span>
        {isOpen ? (
          <ChevronUp className="h-3 w-3" />
        ) : (
          <ChevronDown className="h-3 w-3" />
        )}
      </button>
      {isOpen && (
        <div className="flex items-center gap-4 px-6 pb-3">
          <span className="text-xs text-muted-foreground">
            Scenario and persona controls will appear here.
          </span>
        </div>
      )}
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <DebugPanel />
      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  );
}
