"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import Logo from "../components/Logo";
import { useAuth } from "../context/AuthContext";

export default function SignInPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    setTimeout(() => {
      login(email, email.split("@")[0], false);
      setIsLoading(false);
      setMessage(
        mode === "signin"
          ? "Welcome back to minna tv! Redirecting to profile..."
          : "Account created successfully! Redirecting to profile..."
      );
      setTimeout(() => {
        router.push("/profile");
      }, 1000);
    }, 800);
  };

  const handleGoogleAuth = () => {
    setIsLoading(true);
    setTimeout(() => {
      login("alexander.hayes@gmail.com", "Alexander Hayes", true);
      setIsLoading(false);
      setMessage("Authenticated with Google. Redirecting to profile...");
      setTimeout(() => {
        router.push("/profile");
      }, 900);
    }, 700);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center px-4 sm:px-6 pt-24 pb-16 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Back to Home Link */}
      <div className="w-full max-w-md mb-4 flex items-center justify-between text-xs text-neutral-400">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 hover:text-white transition group py-1"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          <span>Back to minna tv</span>
        </Link>
        <span className="text-neutral-500">Secure Sign In</span>
      </div>

        {/* Centered Minimalist Apple Dark Glass Card */}
      <div className="relative w-full max-w-[440px] rounded-[28px] bg-[#161617]/95 backdrop-blur-2xl border border-white/15 p-8 sm:p-10 shadow-2xl shadow-black/90 text-[#f5f5f7] overflow-hidden">
        {/* Subtle top interior glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent" />

        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-6 pt-2">
          <Logo size="lg" className="mb-4" />
          <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#f5f5f7]">
            {mode === "signin" ? "Sign In to minna tv" : "Create your Account"}
          </h1>
          <p className="mt-2 text-sm text-[#a1a1a6] max-w-xs leading-relaxed">
            {mode === "signin"
              ? "Access your watchlist, resume playback, and stream exclusive 4K HDR originals."
              : "Start streaming minna tv originals with immersive spatial audio on all devices."}
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex p-1 bg-black/50 rounded-full border border-white/10 mb-6">
          <button
            type="button"
            onClick={() => {
              setMode("signin");
              setMessage(null);
            }}
            className={`flex-1 py-2 text-[13px] font-medium rounded-full transition-all duration-200 cursor-pointer ${
              mode === "signin"
                ? "bg-white text-[#1d1d1f] shadow-sm"
                : "text-[#a1a1a6] hover:text-white"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setMessage(null);
            }}
            className={`flex-1 py-2 text-[13px] font-medium rounded-full transition-all duration-200 cursor-pointer ${
              mode === "signup"
                ? "bg-white text-[#1d1d1f] shadow-sm"
                : "text-[#a1a1a6] hover:text-white"
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Status Feedback */}
        {message && (
          <div className="mb-5 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-[13px] text-center font-medium flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{message}</span>
          </div>
        )}

        {/* Auth Form with Floating Labels */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email Input */}
          <div className="relative group">
            <input
              id="page-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder=" "
              className="peer w-full h-14 pt-4 pb-1.5 px-4 rounded-xl bg-[#1c1c1e] border border-white/12 text-[#f5f5f7] placeholder-transparent text-[15px] focus:outline-none focus:border-[#2997ff] focus:ring-1 focus:ring-[#2997ff]/40 transition-all duration-200"
            />
            <label
              htmlFor="page-email"
              className="absolute left-4 top-2 text-xs text-[#a1a1a6] font-medium transition-all duration-200 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-[15px] peer-placeholder-shown:text-[#86868b] peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#d2d2d7]"
            >
              Email address
            </label>
            <Mail className="absolute right-4 top-4.5 w-4 h-4 text-[#86868b] pointer-events-none" />
          </div>

          {/* Password Input */}
          <div className="relative group">
            <input
              id="page-password"
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder=" "
              className="peer w-full h-14 pt-4 pb-1.5 pl-4 pr-11 rounded-xl bg-[#1c1c1e] border border-white/12 text-[#f5f5f7] placeholder-transparent text-[15px] focus:outline-none focus:border-[#2997ff] focus:ring-1 focus:ring-[#2997ff]/40 transition-all duration-200"
            />
            <label
              htmlFor="page-password"
              className="absolute left-4 top-2 text-xs text-[#a1a1a6] font-medium transition-all duration-200 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-[15px] peer-placeholder-shown:text-[#86868b] peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#d2d2d7]"
            >
              Password
            </label>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-4 text-[#86868b] hover:text-white transition cursor-pointer"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Forgot Password link for Sign In */}
          {mode === "signin" && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setMessage(
                    email.trim()
                      ? `Password recovery link sent to ${email.trim()}.`
                      : "Enter your email above to receive a password recovery link."
                  )
                }
                className="text-[13px] text-[#2997ff] hover:underline transition cursor-pointer"
              >
                Forgot password?
              </button>
            </div>
          )}

          {/* Primary Action Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 mt-2 rounded-full bg-white text-[#1d1d1f] font-semibold text-[15px] hover:bg-[#e8e8ed] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-white/5 disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? (
              <span className="inline-block w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            ) : (
              <>
                <span>{mode === "signin" ? "Sign In" : "Create Account"}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Minimalist Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10" />
          </div>
          <div className="relative flex justify-center text-[11px] uppercase tracking-wider">
            <span className="bg-[#0c0c0e] px-3 text-neutral-500">or</span>
          </div>
        </div>

        {/* Dedicated Continue with Google Pill Button */}
        <button
          type="button"
          onClick={handleGoogleAuth}
          disabled={isLoading}
          className="w-full h-12 rounded-full bg-neutral-900/90 hover:bg-neutral-800/90 active:scale-[0.98] border border-white/15 text-white font-medium text-sm flex items-center justify-center gap-3 transition-all duration-200 shadow-sm cursor-pointer"
        >
          {/* Official Google 4-color SVG */}
          <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* Footer Disclaimer */}
        <p className="mt-5 text-center text-xs text-[#86868b] leading-relaxed">
          By continuing, you agree to stream responsibly under{" "}
          <Link href="/" className="text-[#a1a1a6] underline hover:text-white">
            minna tv
          </Link>{" "}
          subscriber terms.
        </p>
      </div>
    </div>
  );
}
