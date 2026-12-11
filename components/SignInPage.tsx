"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function SignInPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/home");
  };

  return (
    <div className="min-h-screen bg-ocean-blue text-light-on-primary font-body antialiased flex flex-col">
      {/* Minimal Top Bar */}
      <header className="w-full max-w-6xl mx-auto px-page-margin py-gutter-lg flex items-center justify-center gap-gutter-md">
        <div className="inline-flex items-center gap-gutter-sm">
          <span className="w-9 h-9 rounded-md bg-electric-chartreuse text-light-on-surface inline-flex items-center justify-center">
            <span
              className="material-symbols-outlined text-title-lg"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              location_on
            </span>
          </span>
          <span className="font-display text-headline-md text-light-on-primary">
            Myzo
          </span>
        </div>
      </header>

      {/* Centered Auth Card */}
      <main className="flex-1 flex items-center justify-center px-page-margin py-gutter-xl">
        <section
          aria-labelledby="login-heading"
          className="w-full max-w-md p-gutter-xl rounded-xl bg-white/15 backdrop-blur-xl text-light-on-primary border border-white/25 shadow-[0_16px_40px_rgba(0,0,0,0.35)] flex flex-col gap-gutter-lg"
        >
          <header className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h1
                id="login-heading"
                className="font-display text-headline-lg text-light-on-primary"
              >
                Sign in
              </h1>
              <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-soft-mint/90 text-light-on-surface font-label text-label-sm">
                <span
                  className="w-2 h-2 rounded-full bg-emerald-green"
                  aria-hidden="true"
                />
                <span>Fast checkout</span>
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-primary-container">
              or{" "}
              <Link
                href="/home"
                className="font-label text-label-lg text-soft-mint hover:underline"
              >
                create an account
              </Link>
            </p>
          </header>

          <form className="flex flex-col gap-gutter-md" onSubmit={handleSubmit}>
            {/* Phone or Email */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-primary-container">
                Phone number or email
              </span>
              <div className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-md bg-white/10 border border-white/25 focus-within:border-soft-mint focus-within:ring-1 focus-within:ring-soft-mint">
                <span
                  className="material-symbols-outlined text-title-lg text-soft-mint shrink-0"
                  aria-hidden="true"
                >
                  person
                </span>
                <input
                  type="text"
                  autoComplete="username"
                  placeholder="you@example.com or +91 98765 43210"
                  required
                  className="w-full border-0 bg-transparent p-0 text-light-on-primary font-body text-body-md placeholder:text-white/60 focus:outline-none focus:ring-0"
                />
              </div>
            </label>

            {/* Password with reveal */}
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <label
                  htmlFor="login-password"
                  className="font-label text-label-sm text-light-on-primary-container"
                >
                  Password
                </label>
                <a
                  href="#forgot-password"
                  className="font-label text-label-sm text-soft-mint hover:underline"
                >
                  Forgot password?
                </a>
              </div>
              <div className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-md bg-white/10 border border-white/25 focus-within:border-soft-mint focus-within:ring-1 focus-within:ring-soft-mint">
                <span
                  className="material-symbols-outlined text-title-lg text-soft-mint shrink-0"
                  aria-hidden="true"
                >
                  lock
                </span>
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  required
                  className="w-full border-0 bg-transparent p-0 text-light-on-primary font-body text-body-md placeholder:text-white/60 focus:outline-none focus:ring-0"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="inline-flex items-center justify-center text-light-on-primary-container hover:text-soft-mint focus-visible:outline focus-visible:outline-2 focus-visible:outline-soft-mint rounded-sm"
                >
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            {/* Primary Submit */}
            <button
              type="submit"
              className="w-full mt-gutter-xs inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full bg-soft-mint text-light-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-electric-chartreuse focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-chartreuse"
            >
              <span>Sign in to Myzo</span>
            </button>
          </form>

          {/* Minimal Divider */}
          <div className="flex items-center gap-gutter-sm">
            <div className="flex-1 h-px bg-white/20" />
            <span className="font-label text-label-sm text-light-on-primary-container">
              or
            </span>
            <div className="flex-1 h-px bg-white/20" />
          </div>

          {/* Social Alternative */}
          <button
            type="button"
            onClick={() => router.push("/home")}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full border border-white/25 bg-white/10 text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-mint"
          >
            <span
              className="material-symbols-outlined text-title-lg text-soft-mint"
              aria-hidden="true"
            >
              account_circle
            </span>
            <span>Continue with Google</span>
          </button>

          <p className="text-center font-body text-label-sm text-light-on-primary-container text-pretty">
            By signing in, you agree to our{" "}
            <a href="#terms" className="text-soft-mint hover:underline">
              Terms
            </a>{" "}
            &amp;{" "}
            <a href="#privacy" className="text-soft-mint hover:underline">
              Privacy Policy
            </a>
            .
          </p>
        </section>
      </main>
    </div>
  );
}
