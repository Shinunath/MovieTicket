import React, { useRef, useState } from "react";
import movies from "./Movies";
import Modal from "./Modal";

function UpcomingMovies() {

  const [showModal, setShowModal] = useState(false);
  const scrollRef = useRef(null);

  // ✅ SCROLL FUNCTIONS
  const scrollLeft = () => {
    scrollRef.current.scrollBy({
      left: -300,   // move left
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({
      left: 300,   // move right
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full px-6 py-4">

      {/* ✅ HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Upcoming Movies</h2>

        <button
          onClick={() => setShowModal(true)}
          className="font-bold hover:underline text-black"
        >
          View all
        </button>
      </div>


      {/* ✅ SCROLL SECTION */}
      <div className="relative">





        {/* ✅ MOVIE SCROLL CONTAINER */}
        <div
          ref={scrollRef}
          className="w-full flex gap-4 overflow-x-auto flex-nowrap pb-4 no-scrollbar"

        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="min-w-[300px] min-width border border-gray-200 rounded-2xl"
            >
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full  object-cover rounded-t-2xl"
              />

              <div className="px-3 py-2">
                <p className="font-bold text-lg">{movie.title}</p>
                <p className="text-gray-500">{movie.genre}</p>
              </div>
            </div>
          ))}
        </div>





      </div>


      {/* ✅ MODAL */}
      <Modal show={showModal} close={() => setShowModal(false)}>

        <h2 className="text-xl mb-4">All Movies</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          {movies.map((movie) => (
            <div key={movie.id} className="rounded-lg overflow-hidden shadow">

              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-[220px] object-cover"
              />

              <div className="p-2">
                <h3 className="text-sm font-semibold">{movie.title}</h3>
                <p className="text-xs text-gray-500">{movie.genre}</p>
              </div>

            </div>
          ))}

        </div>

      </Modal>

    </div>
  );
}

export default UpcomingMovies;
