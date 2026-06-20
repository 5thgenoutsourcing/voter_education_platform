"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Eye, EyeOff, UserPlus, Check, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUp, signIn } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

function getPasswordStrength(password: string): {
  score: number;
  label: string;
  color: string;
} {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { score, label: "Weak", color: "#D62828" };
  if (score === 2) return { score, label: "Fair", color: "#E76F51" };
  if (score === 3) return { score, label: "Good", color: "#C8A951" };
  return { score: 4, label: "Strong", color: "#006400" };
}

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const strength = getPasswordStrength(password);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!agreeTerms) {
      setError("You must agree to the Terms of Service and Privacy Policy.");
      return;
    }

    setLoading(true);
    try {
      const result = await signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
      });
      if (result?.error) {
        setError(
          result.error.message ?? "Registration failed. Please try again."
        );
      } else {
        setSuccess(true);
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    try {
      await signIn.social({ provider: "google" });
    } catch {
      setError("Google registration failed. Please try again.");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative bg-[#0a0a0f]">
      <div className="gradient-mesh fixed inset-0 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div
          className={cn(
            "p-8 sm:p-10",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-3xl shadow-2xl shadow-black/30"
          )}
        >
          <Link href="/" className="inline-flex justify-center w-full mb-6">
            <span className="text-2xl font-bold tracking-tight">
              <span className="text-[#D62828]">E</span>
              <span className="text-[#006400]">l</span>
              <span className="text-[#C8A951]">i</span>
              <span className="text-[#2A9D8F]">m</span>
              <span className="text-white/90">u</span>
            </span>
          </Link>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white mb-2">
              Create Your Account
            </h1>
            <p className="text-white/50 text-sm">
              Join thousands of informed Kenyan voters
            </p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mb-6 p-3 rounded-xl bg-[#D62828]/10 border border-[#D62828]/20 text-[#D62828] text-sm"
            >
              {error}
            </motion.div>
          )}

          {success ? (
            <div className="text-center py-4 space-y-4">
              <div className="h-14 w-14 rounded-full bg-[#006400]/20 flex items-center justify-center mx-auto">
                <svg className="h-7 w-7 text-[#006400]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-white font-semibold text-lg">Check Your Email</h3>
              <p className="text-white/50 text-sm">
                We&apos;ve sent a verification link to <strong className="text-white/70">{email}</strong>.
                Click the link in the email to verify your account and get started.
              </p>
              <p className="text-white/30 text-xs">
                Didn&apos;t receive the email? Check your spam folder or try registering again.
              </p>
              <button
                onClick={() => router.push("/login")}
                className="text-[#C8A951] text-sm hover:underline"
              >
                Go to Sign In
              </button>
            </div>
          ) : (
          <>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-white/60 mb-2"
              >
                Full Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Muthoni"
                autoComplete="name"
                required
                className={cn(
                  "w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-white/25",
                  "bg-white/[0.04] border border-white/[0.08]",
                  "focus:outline-none focus:border-[#C8A951]/40 focus:ring-2 focus:ring-[#C8A951]/10",
                  "transition-all duration-300"
                )}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-white/60 mb-2"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className={cn(
                  "w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-white/25",
                  "bg-white/[0.04] border border-white/[0.08]",
                  "focus:outline-none focus:border-[#C8A951]/40 focus:ring-2 focus:ring-[#C8A951]/10",
                  "transition-all duration-300"
                )}
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-white/60 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 8 characters"
                  autoComplete="new-password"
                  required
                  className={cn(
                    "w-full px-4 py-3 pr-12 rounded-xl text-sm text-white placeholder:text-white/25",
                    "bg-white/[0.04] border border-white/[0.08]",
                    "focus:outline-none focus:border-[#C8A951]/40 focus:ring-2 focus:ring-[#C8A951]/10",
                    "transition-all duration-300"
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {password && (
                <div className="mt-2 space-y-1.5">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className="flex-1 h-1 rounded-full transition-all duration-300"
                        style={{
                          backgroundColor:
                            level <= strength.score
                              ? strength.color
                              : "rgba(255,255,255,0.06)",
                        }}
                      />
                    ))}
                  </div>
                  <p
                    className="text-xs font-medium"
                    style={{ color: strength.color }}
                  >
                    {strength.label}
                  </p>
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="confirm-password"
                className="block text-sm font-medium text-white/60 mb-2"
              >
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  required
                  className={cn(
                    "w-full px-4 py-3 pr-12 rounded-xl text-sm text-white placeholder:text-white/25",
                    "bg-white/[0.04] border border-white/[0.08]",
                    "focus:outline-none focus:border-[#C8A951]/40 focus:ring-2 focus:ring-[#C8A951]/10",
                    "transition-all duration-300",
                    confirmPassword &&
                      password !== confirmPassword &&
                      "border-[#D62828]/40 focus:border-[#D62828]/40 focus:ring-[#D62828]/10"
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {confirmPassword && password !== confirmPassword && (
                <p className="mt-1.5 text-xs text-[#D62828] flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" />
                  Passwords do not match
                </p>
              )}
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-white/[0.15] bg-white/[0.04] text-[#C8A951] focus:ring-[#C8A951]/20"
              />
              <span className="text-xs text-white/50 leading-relaxed">
                I agree to the{" "}
                <Link
                  href="/terms"
                  className="text-[#C8A951] hover:underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="text-[#C8A951] hover:underline"
                >
                  Privacy Policy
                </Link>
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className={cn(
                "w-full py-3 rounded-xl font-semibold text-sm text-white",
                "bg-[#006400] hover:bg-[#007a00]",
                "shadow-lg shadow-[#006400]/25 hover:shadow-[#006400]/40",
                "transition-all duration-300 flex items-center justify-center gap-2",
                "disabled:opacity-50 disabled:cursor-not-allowed"
              )}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="animate-spin h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Creating account...
                </span>
              ) : (
                <>
                  <UserPlus className="h-4 w-4" />
                  Create Account
                </>
              )}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-white/[0.08]" />
            <span className="text-xs text-white/30 uppercase tracking-wider">
              Or continue with
            </span>
            <div className="flex-1 h-px bg-white/[0.08]" />
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className={cn(
              "w-full py-3 rounded-xl font-medium text-sm text-white",
              "backdrop-blur-2xl bg-white/[0.04] border border-white/[0.08]",
              "hover:bg-white/[0.08] hover:border-white/[0.15]",
              "transition-all duration-300 flex items-center justify-center gap-3"
            )}
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </button>

          <p className="mt-6 text-center text-sm text-white/40">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-[#C8A951] hover:text-[#d4b85a] font-medium transition-colors"
            >
              Sign In
            </Link>
          </p>
          </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
