import React from "react";
import { motion } from "framer-motion";

// Self-hosted from /public. /public filenames aren't content-hashed the way
// Vite's bundled assets are, and they carry a week-long Cache-Control (see
// netlify.toml), so the name is numbered: bump it when the photo is replaced
// (and in index.html's preload) rather than reusing a name.
const HERO_IMAGE = "/hero-3.jpg"; // 2576x1419, ~230 KB

// The logo on the wall must stay uncropped, so pick the cut that fits the screen shape.
function heroVideo() {
  const fits = (query) => window.matchMedia(query).matches;
  if (fits("(min-width: 768px) and (min-aspect-ratio: 5/3)")) return "/videos/hero-walk-logo-wide-v3.mp4";
  if (fits("(max-width: 767px), (min-aspect-ratio: 5/4)")) return "/videos/hero-walk-logo-mid-v3.mp4";
  return "/videos/hero-walk-logo-tall-v3.mp4";
}

export default function HeroSection() {
  return (
    <section
      className="relative md:min-h-[100svh] flex flex-col md:flex-row md:items-end overflow-hidden"
    >
      {/* Landscape photo. Desktop: full-bleed behind the copy, with a dark
          scrim on the left so the white text stays legible. Mobile: a band
          across the top with the copy beneath it, as before. */}
      <div className="relative w-full aspect-[4/3] overflow-hidden md:absolute md:inset-0 md:aspect-auto">
        <video
          src={heroVideo()}
          poster={HERO_IMAGE}
          aria-label="Model walking with the AANI woven leather clutch"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />
        <div className="hidden md:block absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/35 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full shrink-0 pt-6 pb-10 md:pt-0 md:pb-8 [@media(min-width:768px)_and_(max-height:760px)]:pb-4">
        <div className="max-w-xl xl:w-1/2 xl:pr-10">

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl [@media(min-width:768px)_and_(max-height:760px)]:text-5xl font-light leading-none tracking-tight text-foreground md:text-white"
          >
            Where minimalism
            <br />
            <span className="italic font-light">meets maximalism</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
            className="mt-10 md:mt-6 [@media(min-width:768px)_and_(max-height:760px)]:mt-3"
          >
            <a
              href="/collection"
              className="inline-flex items-center gap-3 font-sans text-xs tracking-widest uppercase text-foreground md:text-white border-b border-foreground/30 md:border-white/50 pb-1 hover:border-foreground md:hover:border-white transition-colors duration-300"
            >
              Discover
              <span className="text-lg">→</span>
            </a>
          </motion.div>
        </div>
        <p className="mt-8 md:mt-0 md:absolute md:right-12 md:bottom-8 [@media(min-width:768px)_and_(max-height:760px)]:bottom-4 font-serif text-lg tracking-wide text-muted-foreground md:text-white">
          AÂNI <span className="italic">· pronounced A-Aw-Nee</span>
        </p>
      </div>
    </section>
  );
}
