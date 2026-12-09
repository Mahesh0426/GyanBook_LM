"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { signIn } from "../lib/auth-client";
import { authRoutes } from "../lib/auth-routes";
import { AuthShell } from "./auth-shell";
import { GoogleButton } from "./google-button";
import { PasswordInput } from "./password-input";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Where to send the user after login; falls back to the dashboard
  const callbackUrl = searchParams.get("callbackUrl") ?? authRoutes.dashboard;
  const signupHref = `${authRoutes.signup}?callbackUrl=${encodeURIComponent(callbackUrl)}`;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    const { error } = await signIn.email({
      email: email.trim(),
      password,
    });

    if (error) {
      setError(error.message ?? "Invalid email or password.");
      setIsLoading(false);
      return;
    }

    router.push(callbackUrl);
    router.refresh();
  }

  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to continue to your notebooks."
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link
            href={signupHref}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Create one
          </Link>
        </>
      }
    >
      <div className="space-y-6">
        <GoogleButton
          callbackUrl={callbackUrl}
          disabled={isLoading}
          onError={setError}
        />

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          or sign in with email
          <span className="h-px flex-1 bg-border" />
        </div>

        <form onSubmit={(event) => void handleSubmit(event)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="h-11"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <PasswordInput
              id="password"
              autoComplete="current-password"
              placeholder="Your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          {error ? (
            <p
              role="alert"
              className="rounded-xl border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive"
            >
              {error}
            </p>
          ) : null}

          <Button
            type="submit"
            className="h-11 w-full rounded-full"
            disabled={isLoading}
          >
            {isLoading ? <Spinner /> : null}
            Sign in
          </Button>
        </form>

        <div className="rounded-xl border border-dashed bg-muted/40 px-4 py-3 text-sm">
          <p className="mb-1 font-medium">Test credentials</p>
          <p className="text-muted-foreground">
            Email: <span className="font-mono text-foreground">mahesh@gmail.com</span>
          </p>
          <p className="text-muted-foreground">
            Password: <span className="font-mono text-foreground">12345678</span>
          </p>
        </div>
      </div>
    </AuthShell>
  );
}
