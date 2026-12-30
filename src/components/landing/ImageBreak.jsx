import React from "react";
import { Link } from "react-router-dom";

export default function ImageBreak() {
  return (
    <section className="mt-16 md:mt-24">
      <Link
        to="/collection/trellara-flap/vienna-tan"
        aria-label="Shop the Trivette Clutch in Tan"
        className="block relative aspect-[4/5] md:aspect-[16/8] overflow-hidden"
      >
        <img
          src="/aani-trivette-clutch-vienna-tan-woven-leather.jpg"
          alt="Model carrying the AANI Trivette Clutch in Vienna Tan, a hand-woven leather flap clutch with a dome button"
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async"
        />
      </Link>
    </section>
  );
}
