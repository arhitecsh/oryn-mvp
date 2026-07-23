"use client";

import { useState, type FormEvent } from "react";
import { useAuth } from "@/lib/auth-context";
import { isSupabaseConfigured } from "@/lib/supabase-client";

export function AuthScreen() {
  const { signIn, signUp } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!isSupabaseConfigured()) {
    return (
      <main className="min-h-[100svh] bg-paper flex flex-col items-center justify-center p-6">
        <h1 className="text-xl font-semibold text-ink mb-2">telltrack</h1>
        <p className="text-sm text-muted text-center">
          Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable cloud persistence.
        </p>
      </main>
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const action = isRegister ? signUp : signIn;
    const { error } = await action(email, password);
    if (error) {
      setError(error);
    }
    setSubmitting(false);
  }

  return (
    <main className="min-h-[100svh] bg-paper flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <h1 className="text-xl font-semibold text-ink mb-1 text-center">telltrack</h1>
        <p className="text-sm text-muted mb-8 text-center">Your work remembers everything.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-white border border-white/40 text-ink placeholder:text-muted text-sm outline-none focus:border-ink/20 transition-colors"
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full px-4 py-3 rounded-xl bg-white border border-white/40 text-ink placeholder:text-muted text-sm outline-none focus:border-ink/20 transition-colors"
            />
          </div>

          {error && (
            <p className="text-xs text-red-500 text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-ink text-white text-sm font-medium disabled:opacity-50 transition-opacity"
          >
            {submitting ? "Please wait..." : isRegister ? "Create account" : "Sign in"}
          </button>
        </form>

        <p className="text-xs text-muted text-center mt-6">
          {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            onClick={() => { setIsRegister(!isRegister); setError(null); }}
            className="text-ink underline underline-offset-2"
          >
            {isRegister ? "Sign in" : "Create one"}
          </button>
        </p>
      </div>
    </main>
  );
}
