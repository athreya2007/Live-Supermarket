"use client";

import React, { useEffect, useRef, useState } from "react";

interface SearchBarProps {
  location: string;
  onLocationChange: (value: string) => void;
  query: string;
  onQueryChange: (value: string) => void;
}

const CITIES = [
  "Bengaluru, India",
  "Mumbai, India",
  "Delhi, India",
  "Hyderabad, India",
  "Chennai, India",
];

export function SearchBar({
  location,
  onLocationChange,
  query,
  onQueryChange,
}: SearchBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="w-full max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter-md"
      role="search"
      aria-label="Location and restaurant search"
    >
      {/* Custom Location Dropdown */}
      <div ref={dropdownRef} className="relative md:col-span-5">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label="Delivery location"
          className={`w-full flex items-center justify-between gap-gutter-sm min-h-[48px] px-gutter-md py-gutter-sm rounded-lg bg-light-surface-container-lowest text-light-on-surface border transition-all duration-state-change ease-state-change focus:outline-none ${
            isOpen
              ? "border-electric-chartreuse ring-2 ring-electric-chartreuse"
              : "border-light-outline-variant hover:border-deep-teal focus-visible:border-electric-chartreuse focus-visible:ring-2 focus-visible:ring-electric-chartreuse"
          }`}
        >
          <span className="flex items-center gap-gutter-sm min-w-0">
            <span
              className="material-symbols-outlined text-title-lg text-deep-teal shrink-0"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              location_on
            </span>
            <span className="font-body text-body-md text-light-on-surface truncate">
              {location}
            </span>
          </span>
          <span
            className={`material-symbols-outlined text-title-lg text-light-on-surface-variant shrink-0 transition-transform duration-state-change ease-state-change ${
              isOpen ? "rotate-180 text-deep-teal" : ""
            }`}
            aria-hidden="true"
          >
            keyboard_arrow_down
          </span>
        </button>

        {isOpen ? (
          <ul
            role="listbox"
            aria-label="Select delivery location"
            className="absolute left-0 right-0 top-full mt-gutter-xs z-30 p-gutter-xs rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-xl flex flex-col gap-gutter-xs"
          >
            {CITIES.map((city) => {
              const isSelected = city === location;
              return (
                <li key={city} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => {
                      onLocationChange(city);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-gutter-sm min-h-[42px] px-gutter-md py-gutter-sm rounded-md text-left font-body text-body-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-deep-teal ${
                      isSelected
                        ? "bg-light-surface-container-low text-ocean-blue font-semibold"
                        : "text-light-on-surface hover:bg-light-surface-container-low"
                    }`}
                  >
                    <span className="flex items-center gap-gutter-sm truncate">
                      <span
                        className={`material-symbols-outlined text-body-lg shrink-0 ${
                          isSelected
                            ? "text-deep-teal"
                            : "text-light-on-surface-variant"
                        }`}
                        style={{
                          fontVariationSettings: isSelected
                            ? "'FILL' 1"
                            : "'FILL' 0",
                        }}
                        aria-hidden="true"
                      >
                        location_on
                      </span>
                      <span className="truncate">{city}</span>
                    </span>
                    {isSelected ? (
                      <span className="w-5 h-5 rounded-full bg-soft-mint text-light-on-surface inline-flex items-center justify-center shrink-0">
                        <span
                          className="material-symbols-outlined text-body-md"
                          aria-hidden="true"
                        >
                          check
                        </span>
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>

      {/* Search Input */}
      <label className="md:col-span-7 flex items-center gap-gutter-sm min-h-[48px] px-gutter-md py-gutter-sm rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant focus-within:border-electric-chartreuse focus-within:ring-2 focus-within:ring-electric-chartreuse">
        <span
          className="material-symbols-outlined text-title-lg text-deep-teal shrink-0"
          aria-hidden="true"
        >
          search
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search for restaurant, item or more"
          aria-label="Search for restaurant, item or more"
          className="w-full border-0 bg-transparent p-0 text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
        />
        {query ? (
          <button
            type="button"
            onClick={() => onQueryChange("")}
            aria-label="Clear search"
            className="text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change"
          >
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              close
            </span>
          </button>
        ) : null}
      </label>
    </form>
  );
}
