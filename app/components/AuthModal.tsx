"use client";

import React, { useState, useEffect, useRef } from "react";
import { X, Eye, EyeOff, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import Logo from "./Logo";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: "signin" | "signup";
}

export default function AuthModal({
  isOpen,
  onClose,
  initialMode = "signin",
}: AuthModalProps) {
  const [modeOverride, setModeOverride] = useState<"signin" | "signup" | null>(null);
  const mode = modeOverride ?? initialMode;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const modalRef = useRef<HTMLDivElement>(null);

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    setTimeout(() => {
      setIsLoading(false);
      setMessage(
        mode === "signin"
          ? "Welcome back to minna tv!"
          : "Account created! Welcome to minna tv."
      );
      setTimeout(() => {
        onClose();
        setMessage(null);
      }, 1200);
    }, 900);
  };

  const handleGoogleAuth = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setMessage("Connected via Google. Welcome!");
      setTimeout(() => {
        onClose();
        setMessage(null);
      }, 1200);
    }, 800);
  };

  const handleForgotPassword = () => {
    setMessage(
      email.trim()
        ? `Password reset instructions sent to ${email.trim()}.`
        : "Enter your email above and click Forgot password to receive a reset link."
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md transition-all duration-300"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-[440px] rounded-[24px] bg-[#161617]/95 backdrop-blur-2xl border border-white/15 p-7 sm:p-9 shadow-2xl shadow-black/80 animate-modal-in text-[#f5f5f7] overflow-hidden"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 flex items-center justify-center text-[#a1a1a6] hover:text-white transition duration-200 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-col items-center text-center mb-6 pt-2">
          <Logo size="md" className="mb-4" />
          <h2
            id="auth-modal-title"
            className="text-2xl font-bold tracking-[-0.025em] text-[#f5f5f7]"
          >
            {mode === "signin" ? "Sign In to minna tv" : "Create your Account"}
          </h2>
          <p className="mt-2 text-sm text-[#a1a1a6] max-w-xs leading-relaxed">
            {mode === "signin"
              ? "Access your watchlist, resume playback, and enjoy exclusive 4K HDR originals."
              : "Start streaming minna tv originals with immersive spatial audio on all devices."}
          </p>
        </div>

        <div className="flex p-1 bg-black/50 rounded-full border border-white/10 mb-6">
          <button
            type="button"
            onClick={() => {
              setModeOverride("signin");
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
              setModeOverride("signup");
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

        {message && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-[13px] text-center font-medium flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative group">
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder=" "
              className="peer w-full h-14 pt-4 pb-1.5 px-4 rounded-xl bg-[#1c1c1e] border border-white/12 text-[#f5f5f7] placeholder-transparent text-[15px] focus:outline-none focus:border-[#2997ff] focus:ring-1 focus:ring-[#2997ff]/40 transition-all duration-200"
            />
            <label
              htmlFor="auth-email"
              className="absolute left-4 top-2 text-xs text-[#a1a1a6] font-medium transition-all duration-200 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-[15px] peer-placeholder-shown:text-[#86868b] peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#d2d2d7]"
            >
              Email address
            </label>
            <Mail className="absolute right-4 top-4.5 w-4 h-4 text-[#86868b] pointer-events-none" />
          </div>

          <div className="relative group">
            <input
              id="auth-password"
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder=" "
              className="peer w-full h-14 pt-4 pb-1.5 pl-4 pr-11 rounded-xl bg-[#1c1c1e] border border-white/12 text-[#f5f5f7] placeholder-transparent text-[15px] focus:outline-none focus:border-[#2997ff] focus:ring-1 focus:ring-[#2997ff]/40 transition-all duration-200"
            />
            <label
              htmlFor="auth-password"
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

          {mode === "signin" && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-[13px] text-[#2997ff] hover:underline transition cursor-pointer"
              >
                Forgot password?
              </button>
            </div>
          )}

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

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10" />
          </div>
          <div className="relative flex justify-center text-xs uppercase tracking-wider">
            <span className="bg-[#161617] px-3 text-[#86868b]">or</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleGoogleAuth}
          disabled={isLoading}
          className="w-full h-12 rounded-full bg-[#1c1c1e] hover:bg-[#2c2c2e] active:scale-[0.98] border border-white/15 text-[#f5f5f7] font-medium text-[15px] flex items-center justify-center gap-3 transition-all duration-200 shadow-sm cursor-pointer"
        >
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

        <p className="mt-5 text-center text-xs text-[#86868b] leading-relaxed">
          By continuing, you agree to stream responsibly under minna tv subscriber terms.
        </p>
      </div>
    </div>
  );
}
