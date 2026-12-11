import React from "react";

export function Header() {
  return (
    <header className="w-full max-w-6xl mx-auto px-page-margin py-gutter-md md:py-gutter-lg flex flex-col items-center gap-gutter-md sm:flex-row sm:justify-between">
      <a
        href="#top"
        className="inline-flex items-center justify-center gap-gutter-sm rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-chartreuse"
      >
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
      </a>

      <nav
        aria-label="Primary navigation"
        className="flex flex-wrap items-center justify-center gap-gutter-sm md:gap-gutter-lg"
      >
        <a
          href="#corporate"
          className="hidden md:inline-block font-label text-label-lg text-light-on-primary-container hover:text-light-on-primary transition-colors duration-state-change ease-state-change"
        >
          Myzo Corporate
        </a>
        <a
          href="#partner"
          className="hidden md:inline-block font-label text-label-lg text-light-on-primary-container hover:text-light-on-primary transition-colors duration-state-change ease-state-change"
        >
          Partner with us
        </a>

        <button
          type="button"
          className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-md py-gutter-sm rounded-full border border-light-on-primary-container text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-chartreuse"
        >
          <span
            className="material-symbols-outlined text-title-lg"
            aria-hidden="true"
          >
            north_east
          </span>
          <span>Get the app</span>
        </button>

        <button
          type="button"
          className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg py-gutter-sm rounded-full bg-electric-chartreuse text-light-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-bright-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary"
        >
          <span>Sign in</span>
        </button>
      </nav>
    </header>
  );
}
