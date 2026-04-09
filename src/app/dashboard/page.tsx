"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2, Shield, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    // Auto-redirect based on role (optional — user can also use sidebar)
  }, [session, router]);

  if (status === "loading") {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-zinc-400" />
      </div>
    );
  }

  const isAdmin = session?.user?.role === "admin";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          Overview of your account
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="transition-all duration-200 hover:shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800">
                {isAdmin ? (
                  <Shield className="h-6 w-6 text-zinc-600 dark:text-zinc-400" />
                ) : (
                  <User className="h-6 w-6 text-zinc-600 dark:text-zinc-400" />
                )}
              </div>
              <div>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Your Role
                </p>
                <p className="text-xl font-bold capitalize text-zinc-900 dark:text-white">
                  {session?.user?.role}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="transition-all duration-200 hover:shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800">
                <User className="h-6 w-6 text-zinc-600 dark:text-zinc-400" />
              </div>
              <div>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Logged in as
                </p>
                <p className="text-xl font-bold text-zinc-900 dark:text-white">
                  {session?.user?.name}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="transition-all duration-200 hover:shadow-md sm:col-span-2 lg:col-span-1">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800">
                <span className="text-lg">📧</span>
              </div>
              <div>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Email
                </p>
                <p className="text-sm font-medium text-zinc-900 dark:text-white">
                  {session?.user?.email}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardContent className="p-6">
          <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
            Quick Actions
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              onClick={() => router.push("/dashboard/user")}
              className="flex items-center gap-3 rounded-lg border border-zinc-200 p-4 text-left transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:border-zinc-600 dark:hover:bg-zinc-800/50"
            >
              <User className="h-5 w-5 text-zinc-500" />
              <div>
                <p className="font-medium text-zinc-900 dark:text-white">
                  View Profile
                </p>
                <p className="text-sm text-zinc-500">
                  See your account details
                </p>
              </div>
            </button>

            {isAdmin && (
              <button
                onClick={() => router.push("/dashboard/admin")}
                className="flex items-center gap-3 rounded-lg border border-zinc-200 p-4 text-left transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:border-zinc-600 dark:hover:bg-zinc-800/50"
              >
                <Shield className="h-5 w-5 text-zinc-500" />
                <div>
                  <p className="font-medium text-zinc-900 dark:text-white">
                    Manage Users
                  </p>
                  <p className="text-sm text-zinc-500">
                    View, create, edit, and delete users
                  </p>
                </div>
              </button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
