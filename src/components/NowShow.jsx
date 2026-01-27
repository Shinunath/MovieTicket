import React, { useState, useEffect } from "react";
import ModalMovie from "./ModalMovie";
import { NavLink } from "react-router-dom";

function NowShow() {
  const [showModal, setShowModal] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getdata = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/movies/getmovies");

      if (!res.ok) {
        throw new Error("Failed to fetch movies");
      }

      const data = await res.json();

      // ✅ IMPORTANT: API returns { success, data: [] }
      setMovies(Array.isArray(data.data) ? data.data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getdata();
  }, []);

  const liItems = [
    "Filter",
    "Top Selling",
    "English",
    "Hindi",
    "Romance",
    "Drama",
    "3D",
  ];

  if (loading) {
    return <p className="text-center py-10">Loading movies...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  return (
    <>
      <div className="py-10 px-5">
        <h2 className="text-2xl font-bold">Now Showing in Indore</h2>

        {/* FILTER TAGS */}
        <ul className="flex flex-wrap gap-5 py-5">
          {liItems.map((item, index) => (
            <li
              key={index}
              className="border border-gray-600 px-3 py-1 rounded font-semibold cursor-pointer"
            >
              {item}
            </li>
          ))}
        </ul>

        {/* MOVIES LIST */}
        <div className="w-full flex justify-start flex-wrap gap-3 gap-y-8">
          {movies.map((movie) => (
            <NavLink to={`/movie/${(movies.name)}`}
              key={movie._id}
              onClick={() => {
                setSelectedMovie(movie);
                setShowModal(true);
              }}
              className="w-[280px] border border-gray-200 rounded-2xl
    cursor-pointer hover:scale-102 transition"
            >
              <img
                src={movie.poster?.url}
                alt={movie.name}
                className="w-full h-[380px] object-cover rounded-t-2xl"
              />

              <div className="px-2 my-3">
                <p className="font-bold text-xl">{movie.name}</p>

                <p className="text-gray-500">
                  {Array.isArray(movie.genre)
                    ? movie.genre.join(", ")
                    : movie.genre}
                </p>
              </div>
            </NavLink>
          ))}

        </div>
      </div>

      {/* MODAL */}
      <ModalMovie
        show={showModal}
        movie={selectedMovie}
        close={() => setShowModal(false)}
      />
    </>
  );
}

export default NowShow;
