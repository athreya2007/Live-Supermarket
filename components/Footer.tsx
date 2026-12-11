import React from "react";

export function Footer() {
  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant">
      <div className="max-w-5xl mx-auto px-page-margin py-gutter-xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-gutter-xl text-center">
        <div className="flex flex-col items-center gap-gutter-sm">
          <div className="inline-flex items-center justify-center gap-gutter-sm">
            <span className="w-7 h-7 rounded-sm bg-ocean-blue text-electric-chartreuse inline-flex items-center justify-center">
              <span
                className="material-symbols-outlined text-body-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                location_on
              </span>
            </span>
            <span className="font-display text-title-lg text-light-on-surface">
              Myzo
            </span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant">
            © 2026 Myzo Limited
          </p>
        </div>

        <div className="flex flex-col items-center gap-gutter-sm">
          <h3 className="font-label text-label-lg text-light-on-surface">
            Company
          </h3>
          <a
            href="#about"
            className="font-body text-body-md text-light-on-surface-variant hover:text-deep-teal transition-colors duration-state-change"
          >
            About Us
          </a>
          <a
            href="#careers"
            className="font-body text-body-md text-light-on-surface-variant hover:text-deep-teal transition-colors duration-state-change"
          >
            Careers
          </a>
          <a
            href="#one"
            className="font-body text-body-md text-light-on-surface-variant hover:text-deep-teal transition-colors duration-state-change"
          >
            Myzo One
          </a>
        </div>

        <div className="flex flex-col items-center gap-gutter-sm">
          <h3 className="font-label text-label-lg text-light-on-surface">
            Contact us
          </h3>
          <a
            href="#help"
            className="font-body text-body-md text-light-on-surface-variant hover:text-deep-teal transition-colors duration-state-change"
          >
            Help &amp; Support
          </a>
          <a
            href="#partner"
            className="font-body text-body-md text-light-on-surface-variant hover:text-deep-teal transition-colors duration-state-change"
          >
            Partner with us
          </a>
          <a
            href="#ride"
            className="font-body text-body-md text-light-on-surface-variant hover:text-deep-teal transition-colors duration-state-change"
          >
            Ride with us
          </a>
        </div>

        <div className="flex flex-col items-center gap-gutter-sm">
          <h3 className="font-label text-label-lg text-light-on-surface">
            Available in
          </h3>
          <a
            href="#bangalore"
            className="font-body text-body-md text-light-on-surface-variant hover:text-deep-teal transition-colors duration-state-change"
          >
            Bangalore
          </a>
          <a
            href="#mumbai"
            className="font-body text-body-md text-light-on-surface-variant hover:text-deep-teal transition-colors duration-state-change"
          >
            Mumbai
          </a>
          <a
            href="#delhi"
            className="font-body text-body-md text-light-on-surface-variant hover:text-deep-teal transition-colors duration-state-change"
          >
            Delhi
          </a>
        </div>
      </div>
    </footer>
  );
}
