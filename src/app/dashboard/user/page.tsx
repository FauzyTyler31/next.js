"use client";

import { useSession } from "next-auth/react";
import { Loader2, Mail, User, Shield, Calendar } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function UserProfilePage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-zinc-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          My Profile
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          Your account information
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <Card className="lg:col-span-1">
          <CardContent className="flex flex-col items-center p-8">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-zinc-100 text-3xl font-bold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
              {session?.user?.name?.charAt(0)?.toUpperCase() || "?"}
            </div>
            <h2 className="mt-4 text-xl font-semibold text-zinc-900 dark:text-white">
              {session?.user?.name}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {session?.user?.email}
            </p>
            <Badge
              variant={
                session?.user?.role === "admin" ? "default" : "secondary"
              }
              className="mt-3"
            >
              {session?.user?.role === "admin" ? (
                <Shield className="mr-1 h-3 w-3" />
              ) : (
                <User className="mr-1 h-3 w-3" />
              )}
              {session?.user?.role}
            </Badge>
          </CardContent>
        </Card>

        {/* Details Card */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Account Details</CardTitle>
            <CardDescription>
              Your personal information and account settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                  <User className="h-4 w-4" />
                  Full Name
                </div>
                <p className="text-base font-medium text-zinc-900 dark:text-white">
                  {session?.user?.name}
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                  <Mail className="h-4 w-4" />
                  Email Address
                </div>
                <p className="text-base font-medium text-zinc-900 dark:text-white">
                  {session?.user?.email}
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                  <Shield className="h-4 w-4" />
                  Role
                </div>
                <p className="text-base font-medium capitalize text-zinc-900 dark:text-white">
                  {session?.user?.role}
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                  <Calendar className="h-4 w-4" />
                  User ID
                </div>
                <p className="break-all font-mono text-sm text-zinc-600 dark:text-zinc-400">
                  {session?.user?.id}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
