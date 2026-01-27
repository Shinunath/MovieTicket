import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function Slider() {
  const [movies, setMovies] = useState([]);
  const [index, setIndex] = useState(0);

  const getdata = async () => {
    const res = await fetch("http://localhost:3000/api/movies/getmovies");
    const result = await res.json();
    setMovies(Array.isArray(result.data) ? result.data : []);
  };

  useEffect(() => {
    getdata();
  }, []);

  // ✅ prevent crash
  if (movies.length === 0) return null;

  const movie = movies[index];

  const next = () =>
    setIndex((prev) => (prev + 1) % movies.length);

  const prev = () =>
    setIndex((prev) => (prev - 1 + movies.length) % movies.length);

  return (
    <div className="relative w-full h-[450px] overflow-hidden">

      {/* BLURRED BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-md scale-110"
        style={{
          backgroundImage: `url(${movie.poster?.url})`,
        }}
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center justify-between px-12 text-white">

        {/* LEFT */}
        <div className="space-y-3">
          <h1 className="text-4xl font-bold">{movie.name}</h1>
          <p className="text-lg">
            {movie.genre.join(", ")}
          </p>

          <button className="mt-4 px-6 py-3 bg-black rounded-full hover:bg-gray-900 transition">
            Book now
          </button>
        </div>

        {/* RIGHT POSTER */}
        <img
          src={movie.poster?.url}
          alt={movie.name}
          className="h-[320px] w-[230px] object-cover rounded-xl shadow-xl hidden md:block"
        />
      </div>

      {/* ARROWS */}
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
    </div>
  );
}

export default Slider;
