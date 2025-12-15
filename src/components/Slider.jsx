import React, { useState } from "react";
import movies from './Movies'
import { ChevronLeft, ChevronRight } from "lucide-react";

function Slider() {
  const [index, setIndex] = useState(0);
  const movie = movies[index];

  const next = () => setIndex((prev) => (prev + 1) % movies.length);
  const prev = () => setIndex((prev) => (prev - 1 + movies.length) % movies.length);

  return (
    <div className="relative w-full h-[450px] overflow-hidden hidden">

      {/* ✅ BLURRED BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-md scale-110"
        style={{
          backgroundImage: `url(${movie.bg})`,
        }}
      ></div>

      {/* ✅ DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* ✅ MAIN CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center justify-between px-12 text-white">

        {/* LEFT */}
        <div className="space-y-3">
          <h1 className="text-4xl font-bold">{movie.title}</h1>
          <p className="text-lg">{movie.genre}</p>

          <button className="mt-4 px-6 py-3 bg-black rounded-full hover:bg-gray-900 transition">
            Book now
          </button>
        </div>

        {/* RIGHT POSTER */}
        <img
          src={movie.poster}
          alt={movie.title}
          className="h-[320px] w-[230px] object-cover rounded-xl shadow-xl hidden md:block"
        />
      </div>

      {/* ✅ ARROWS */}
      <button
        onClick={prev}
        className="absolute z-20 left-5 top-1/2 -translate-y-1/2 bg-white/70 p-2 rounded-full"
      >
        <ChevronLeft />
      </button>

      <button
        onClick={next}
        className="absolute z-20 right-5 top-1/2 -translate-y-1/2 bg-white/70 p-2 rounded-full"
      >
        <ChevronRight />
      </button>

      {/* ✅ DOTS */}
      <div className="absolute z-20 bottom-6 w-full flex justify-center gap-2">
        {movies.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i)}
            className={`cursor-pointer rounded-full transition-all
             ${i === index ? "w-6 h-2.5 bg-white" : "w-2.5 h-2.5 bg-gray-400"}
            `}
          />
        ))}
      </div>

    </div>
  );
}

export default Slider;
