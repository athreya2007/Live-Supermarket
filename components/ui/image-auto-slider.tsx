"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Navigation,
  Star,
} from "lucide-react";
import { Store360Modal, type Stop360 } from "@/components/Store360Modal";

export interface Supermarket {
  id: string;
  name: string;
  location: string;
  distanceKm: number;
  rating: number;
  image: string;
  stops?: Stop360[];
}

const SLIDER_IMAGES = [
  "https://cdn.21st.dev/assets/mirror/0b/0b2eee3635f20ec932fa27ae8db24eb760045aee6dd53c6cd05b01799761b6fb.jpg",
  "https://cdn.21st.dev/assets/mirror/a0/a0e1a6affa10f9d1304e1ec7a0a074efa2e5befddbe5f55ec1674ca4606a7272.jpg",
  "https://cdn.21st.dev/assets/mirror/c5/c50a953b2534eeb024de5eb84901abda556e6a8faa74bb6c13983557f14f02e2.jpg",
  "https://cdn.21st.dev/assets/mirror/2c/2c3bda48c0009be1f143cfed1b28a012de388bcd39d662df550ec1d28966b864.jpg",
  "https://cdn.21st.dev/assets/mirror/df/df5b37ca7d83d93ddbece6430932d006f89d70704f4cf14c91bc724b9653ec9f.jpg",
  "https://cdn.21st.dev/assets/mirror/fe/fe0e5e4058e6fc722507077aa70c1e0fd48ee254ab0bae5512902dc6729ff155.jpg",
  "https://cdn.21st.dev/assets/mirror/6f/6ff6818c9f0e9b6b28eb7f16f650538626b00cf3b10c36eac6840d280c799636.jpg",
  "https://cdn.21st.dev/assets/mirror/97/971ee8523c7efc71ed5323f0b7c386b7b09dde6af9bae9bedd7288ca7a787b40.jpg",
];

export const NEAREST_SUPERMARKETS: Supermarket[] = [
  {
    id: "grace-supermarket",
    name: "Grace Supermarket",
    location: "Indiranagar, 100ft Rd",
    distanceKm: 0.6,
    rating: 4.8,
    image: SLIDER_IMAGES[0],
    stops: [
      { id: "frame_035", label: "Stop 35 (2:50)", panorama: "/panoramas/frame_035.jpg" },
      { id: "frame_036", label: "Stop 36 (2:55)", panorama: "/panoramas/frame_036.jpg" },
    ],
  },
  {
    id: "freshmart-central",
    name: "FreshMart Central",
    location: "Koramangala 4th Block",
    distanceKm: 1.1,
    rating: 4.7,
    image: SLIDER_IMAGES[1],
    stops: [
      { id: "frame_032", label: "Stop 32 (2:35)", panorama: "/panoramas/frame_032.jpg" },
      { id: "frame_033", label: "Stop 33 (2:40)", panorama: "/panoramas/frame_033.jpg" },
    ],
  },
  {
    id: "natures-basket",
    name: "Nature's Basket",
    location: "MG Road, Central",
    distanceKm: 1.4,
    rating: 4.6,
    image: SLIDER_IMAGES[2],
    stops: [
      { id: "frame_044", label: "Stop 44 (3:35)", panorama: "/panoramas/frame_044.jpg" },
      { id: "frame_045", label: "Stop 45 (3:40)", panorama: "/panoramas/frame_045.jpg" },
      { id: "frame_046", label: "Stop 46 (3:45)", panorama: "/panoramas/frame_046.jpg" },
      { id: "frame_047", label: "Stop 47 (3:50)", panorama: "/panoramas/frame_047.jpg" },
    ],
  },
  {
    id: "reliance-smart-bazaar",
    name: "Reliance Smart Bazaar",
    location: "HSR Layout Sector 2",
    distanceKm: 1.8,
    rating: 4.5,
    image: SLIDER_IMAGES[3],
  },
  {
    id: "star-hypermarket",
    name: "Star Hypermarket",
    location: "Jayanagar 3rd Block",
    distanceKm: 2.1,
    rating: 4.7,
    image: SLIDER_IMAGES[4],
  },
  {
    id: "nilgiris-1905",
    name: "Nilgiris 1905",
    location: "Brigade Road",
    distanceKm: 2.3,
    rating: 4.5,
    image: SLIDER_IMAGES[5],
  },
  {
    id: "spar-hypermarket",
    name: "Spar Hypermarket",
    location: "Whitefield Main Rd",
    distanceKm: 2.9,
    rating: 4.4,
    image: SLIDER_IMAGES[6],
  },
  {
    id: "more-megastore",
    name: "More Megastore",
    location: "Marathahalli Bridge",
    distanceKm: 3.2,
    rating: 4.3,
    image: SLIDER_IMAGES[7],
  },
  {
    id: "ratnadeep-supermarket",
    name: "Ratnadeep Supermarket",
    location: "Sadashivanagar",
    distanceKm: 3.6,
    rating: 4.6,
    image: SLIDER_IMAGES[0],
  },
  {
    id: "metro-fresh-carry",
    name: "Metro Fresh & Carry",
    location: "Yeshwanthpur",
    distanceKm: 4.1,
    rating: 4.4,
    image: SLIDER_IMAGES[1],
  },
];

const STEP_HOLD_MS = 2400;

interface NearestSupermarketsSliderProps {
  userLocation?: string;
  searchQuery?: string;
}

export const Component = ({
  userLocation = "Bengaluru, India",
  searchQuery = "",
}: NearestSupermarketsSliderProps) => {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredStores = NEAREST_SUPERMARKETS.filter(
    (store) =>
      normalizedQuery === "" ||
      store.name.toLowerCase().includes(normalizedQuery) ||
      store.location.toLowerCase().includes(normalizedQuery)
  );

  const storesToRender =
    filteredStores.length > 0 ? filteredStores : NEAREST_SUPERMARKETS;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [translateX, setTranslateX] = useState(0);
  const [activeStore360, setActiveStore360] = useState<Supermarket | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const safeIndex = activeIndex % storesToRender.length;

  useEffect(() => {
    if (isPaused || storesToRender.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % storesToRender.length);
    }, STEP_HOLD_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, storesToRender.length]);

  useEffect(() => {
    function updateCenterOffset() {
      const container = containerRef.current;
      const activeCard = cardRefs.current[safeIndex];
      if (!container || !activeCard) return;

      const containerCenter = container.clientWidth / 2;
      const cardCenter = activeCard.offsetLeft + activeCard.offsetWidth / 2;
      setTranslateX(containerCenter - cardCenter);
    }

    updateCenterOffset();
    window.addEventListener("resize", updateCenterOffset);
    return () => window.removeEventListener("resize", updateCenterOffset);
  }, [safeIndex, storesToRender.length]);

  const goPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + storesToRender.length) % storesToRender.length
    );
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % storesToRender.length);
  };

  return (
    <section
      aria-label="Nearest Supermarkets"
      className="w-full pt-gutter-sm flex flex-col items-center text-center gap-gutter-md"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="flex flex-col items-center gap-gutter-xs px-page-margin">
        <div className="inline-flex items-center justify-center gap-gutter-sm">
          <span
            className="w-2.5 h-2.5 rounded-full bg-electric-chartreuse shrink-0"
            aria-hidden="true"
          />
          <h2 className="font-headline text-title-lg text-light-on-primary">
            Nearest Supermarkets
          </h2>
        </div>
        <p className="font-body text-body-md text-light-on-primary-container">
          {filteredStores.length > 0
            ? `${storesToRender.length} stores near ${userLocation}`
            : `No exact match for "${searchQuery}" — showing all ${NEAREST_SUPERMARKETS.length} stores near ${userLocation}`}
        </p>
      </div>

      {/* Centered Step Carousel (Full Width) */}
      <div
        ref={containerRef}
        className="scroll-container-mask w-full overflow-hidden py-gutter-md"
      >
        <div
          style={{ transform: `translateX(${translateX}px)` }}
          className="flex items-center gap-gutter-md sm:gap-gutter-lg w-max transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          {storesToRender.map((store, index) => {
            const isActive = index === safeIndex;
            return (
              <article
                key={store.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                onClick={() => {
                  setActiveIndex(index);
                  if (store.stops?.length) {
                    setActiveStore360(store);
                  }
                }}
                className={`relative cursor-pointer flex-shrink-0 w-60 sm:w-64 md:w-72 h-72 sm:h-80 rounded-xl overflow-hidden text-light-on-primary border transition-all duration-500 ease-out flex flex-col justify-between ${
                  isActive
                    ? "scale-105 opacity-100 z-10 border-white/35 shadow-[0_16px_40px_rgba(0,0,0,0.4)]"
                    : "scale-90 opacity-65 hover:opacity-90 border-white/15 shadow-lg"
                }`}
              >
                {/* Full-bleed background image */}
                <img
                  src={store.image}
                  alt={store.name}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ocean-blue/90 via-ocean-blue/35 to-black/20"
                  aria-hidden="true"
                />

                {/* Top badges */}
                <div className="relative z-10 flex items-center justify-between p-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-soft-mint/90 backdrop-blur-md text-light-on-surface font-mono text-mono-sm shadow-sm">
                    <Navigation
                      className="w-3.5 h-3.5 text-ocean-blue"
                      aria-hidden="true"
                    />
                    <span>{store.distanceKm.toFixed(1)} km</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ocean-blue/75 border border-white/25 text-light-on-primary font-label text-label-sm backdrop-blur-md shadow-sm">
                    <Star
                      className="w-3.5 h-3.5 text-electric-chartreuse fill-electric-chartreuse"
                      aria-hidden="true"
                    />
                    <span>{store.rating.toFixed(1)}</span>
                  </span>
                </div>

                {/* Frosted glass bottom info */}
                <div className="relative z-10 p-gutter-md bg-white/15 backdrop-blur-xl border-t border-white/20 flex flex-col items-center text-center gap-gutter-xs">
                  <h3 className="font-headline text-title-lg text-light-on-primary truncate w-full">
                    {store.name}
                  </h3>
                  <p className="inline-flex items-center justify-center gap-1 font-body text-body-md text-light-on-primary-container truncate w-full">
                    <MapPin
                      className="w-4 h-4 text-soft-mint shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">{store.location}</span>
                  </p>
                  <span className="font-mono text-mono-sm text-soft-mint pt-gutter-xs">
                    {store.distanceKm.toFixed(1)} km from your location
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Centered Back & Front Arrows */}
      <div className="flex items-center justify-center gap-gutter-md">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous supermarket"
          className="w-10 h-10 rounded-full border border-light-on-primary-container/50 text-light-on-primary inline-flex items-center justify-center hover:bg-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-chartreuse"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next supermarket"
          className="w-10 h-10 rounded-full border border-light-on-primary-container/50 text-light-on-primary inline-flex items-center justify-center hover:bg-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-chartreuse"
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {activeStore360?.stops && (
        <Store360Modal
          storeName={activeStore360.name}
          stops={activeStore360.stops}
          onClose={() => setActiveStore360(null)}
        />
      )}
    </section>
  );
};

export { Component as NearestSupermarketsSlider };
