import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import SEO from "@/components/SEO";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="About Us"
        description="Minimal lines. Maximal presence. AANI handbags and accessories."
        path="/about"
      />
      <Navbar />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="pt-36 pb-28 max-w-2xl mx-auto px-6 text-center"
      >
        <p className="font-sans text-xs tracking-widest uppercase text-primary mb-3">About Us</p>
        <h1 className="font-serif text-4xl md:text-6xl font-light leading-tight mb-8">
          Minimal lines.<br /><span className="italic">Maximal presence.</span>
        </h1>
        <div className="space-y-6 font-sans text-sm md:text-base leading-relaxed text-muted-foreground mb-12">
          <p>Handbags and accessories crafted to live between a quiet place and a statement piece.</p>
          <p>Clean silhouettes, oversized shapes and striking details.</p>
          <p>For the woman who knows her worth, knows her style and knows her signature.</p>
          <img src="/aani-metier-logo.png" alt="AANI Métier" width="800" height="315" className="block h-14 md:h-16 w-auto mx-auto !mt-12 dark:invert" />
        </div>
        <Link
          to="/collection"
          className="inline-block font-sans text-xs tracking-widest uppercase border border-foreground/30 px-8 py-4 hover:bg-foreground hover:text-background transition-colors"
        >
          Shop the Collection
        </Link>
      </motion.div>
      <Footer />
    </div>
  );
}
