"use client";

import React, { useState } from "react";
import { Header } from "./Header";
import { SearchBar } from "./SearchBar";
import { NearestSupermarketsSlider } from "./ui/image-auto-slider";
import { QuickBrowse } from "./QuickBrowse";
import { Footer } from "./Footer";

export function HomeShell() {
  const [location, setLocation] = useState("Bengaluru, India");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div id="top" className="min-h-screen flex flex-col bg-light-surface">
      {/* Hero & Top Navigation */}
      <div className="bg-ocean-blue text-light-on-primary">
        <Header />

        <section className="w-full max-w-6xl mx-auto px-page-margin pt-gutter-lg pb-section flex flex-col items-center text-center gap-gutter-lg md:gap-gutter-xl">
          <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              Order food &amp; groceries. Discover best restaurants.
            </h1>
          </div>

          <SearchBar
            location={location}
            onLocationChange={setLocation}
            query={searchQuery}
            onQueryChange={setSearchQuery}
          />

          <NearestSupermarketsSlider
            userLocation={location}
            searchQuery={searchQuery}
          />
        </section>
      </div>

      {/* Quick Browse Section */}
      <main className="flex-1 bg-light-surface">
        <QuickBrowse location={location} searchQuery={searchQuery} />
      </main>

      <Footer />
    </div>
  );
}
