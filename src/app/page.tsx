import Link from "next/link";
import { Shield, ArrowRight, Lock, Users, Database } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 dark:bg-white">
            <Shield className="h-4 w-4 text-white dark:text-zinc-900" />
          </div>
          <span className="text-lg font-bold">AuthPanel</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Sign in
            </Button>
          </Link>
          <Link href="/signup">
            <Button size="sm">
              Get Started
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <div className="mx-auto max-w-3xl">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-1.5 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
            </span>
            Built with Next.js + Supabase
          </div>

          {/* Title */}
          <h1 className="mb-4 text-5xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
            Simple Auth
            <br />
            <span className="bg-gradient-to-r from-zinc-600 to-zinc-400 bg-clip-text text-transparent dark:from-zinc-400 dark:to-zinc-600">
              Dashboard Demo
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mb-8 max-w-xl text-lg text-zinc-500 dark:text-zinc-400">
            A clean, fullstack Next.js application with role-based
            authentication, admin CRUD dashboard, and Supabase database.
            Perfect for learning how auth works.
          </p>

          {/* CTAs */}
          <div className="flex items-center justify-center gap-4">
            <Link href="/signup">
              <Button size="lg" className="text-base">
                Create Account
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="text-base">
                Sign In
              </Button>
            </Link>
          </div>

          {/* Demo Credentials */}
          <div className="mt-12 rounded-xl border border-zinc-200 bg-zinc-50 p-6 text-left dark:border-zinc-800 dark:bg-zinc-900/50">
            <p className="mb-3 text-sm font-semibold text-zinc-900 dark:text-white">
              🔑 Demo Credentials
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-900">
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Admin Account
                </p>
                <p className="mt-1 font-mono text-sm text-zinc-900 dark:text-white">
                  admin@example.com
                </p>
                <p className="font-mono text-sm text-zinc-500">admin123</p>
              </div>
              <div className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-900">
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  User Account
                </p>
                <p className="mt-1 font-mono text-sm text-zinc-900 dark:text-white">
                  user@example.com
                </p>
                <p className="font-mono text-sm text-zinc-500">user123</p>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mx-auto mt-20 grid max-w-4xl gap-6 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-200 p-6 text-left transition-all duration-200 hover:border-zinc-300 hover:shadow-sm dark:border-zinc-800 dark:hover:border-zinc-700">
            <Lock className="mb-3 h-5 w-5 text-zinc-600 dark:text-zinc-400" />
            <h3 className="mb-1 font-semibold text-zinc-900 dark:text-white">
              Authentication
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              NextAuth.js with credentials provider, JWT sessions, and
              middleware protection.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 p-6 text-left transition-all duration-200 hover:border-zinc-300 hover:shadow-sm dark:border-zinc-800 dark:hover:border-zinc-700">
            <Users className="mb-3 h-5 w-5 text-zinc-600 dark:text-zinc-400" />
            <h3 className="mb-1 font-semibold text-zinc-900 dark:text-white">
              Role-Based Access
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Admin and User roles with middleware enforcement and conditional
              UI rendering.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 p-6 text-left transition-all duration-200 hover:border-zinc-300 hover:shadow-sm dark:border-zinc-800 dark:hover:border-zinc-700">
            <Database className="mb-3 h-5 w-5 text-zinc-600 dark:text-zinc-400" />
            <h3 className="mb-1 font-semibold text-zinc-900 dark:text-white">
              Supabase DB
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              PostgreSQL database with full CRUD operations via Supabase
              client library.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 py-6 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        Built with Next.js, NextAuth.js, Supabase & shadcn/ui
      </footer>
    </div>
  );
}
