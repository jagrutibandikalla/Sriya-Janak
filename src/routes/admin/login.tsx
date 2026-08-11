import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { photos } from "@/data/wedding";
import { toast } from "sonner";
import { Lock, Mail, Sparkles } from "lucide-react";

export const Route = createFileRoute("/admin/login")({
  component: AdminLogin,
});

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }
    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("Welcome back to Sriya & Janak CMS Console");
      navigate({ to: "/admin" });
    } catch (err: any) {
      console.error("Login failed:", err);
      toast.error(err.message || "Invalid credentials. Please check your admin details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-nearblack p-6">
      {/* Background radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, color-mix(in oklab, var(--maroon-deep) 65%, transparent) 0%, var(--nearblack) 70%)",
        }}
      />

      <div className="relative w-full max-w-md border border-gold/40 bg-nearblack/90 p-8 sm:p-10 shadow-[0_0_50px_rgba(201,168,76,0.15)] rounded-lg">
        <div className="flex flex-col items-center text-center">
          <div className="relative">
            <img
              src={photos.monogram}
              alt="S & J Monogram"
              className="h-16 w-16 rounded-full object-contain border border-gold/50 shadow-[0_0_20px_rgba(201,168,76,0.3)]"
            />
          </div>
          <h1 className="mt-5 font-display text-3xl text-gold-light">Admin CMS Console</h1>
          <p className="mt-1 label-caps text-ivory/60">Sriya &amp; Janak Wedding Platform</p>
        </div>

        <form onSubmit={handleLogin} className="mt-8 space-y-6">
          <div>
            <label className="block label-caps text-gold-light mb-2">Admin Email</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gold/60" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@wedding.com"
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 pl-10 pr-4 py-3 text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block label-caps text-gold-light mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gold/60" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 pl-10 pr-4 py-3 text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded bg-gradient-to-r from-gold-deep via-gold to-gold-deep py-3.5 font-heading text-sm uppercase tracking-[0.2em] text-maroon-deep transition-all hover:brightness-110 disabled:opacity-50 font-medium"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-maroon-deep border-t-transparent" />
                Signing in…
              </span>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Sign In to Console
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-xs text-ivory/40">
          Protected by Firebase Authentication · Secure Admin Portal
        </div>
      </div>
    </div>
  );
}
