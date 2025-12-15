import React, { useState } from "react";
import movies from "./Movies";
import MovieModal from "./MovieModal";
// import { Link } from "react-router-dom";
import MovieDetails from "./Moviedetails";
import ModalMovie from "./ModalMovie";

function NowShow() {

    const [showModal, setShowModal] = useState(false);
    const [selectedMovie, setSelectedMovie] = useState(null);


    const liItems = ["Filter", "Top Selling", "English", "Hindi", "Romance", "Drama", "3D"];

    // ✅ Open Modal
    const openModal = (movie) => {
        setSelectedMovie(movie);
        setShowModal(true);
    };

    return (
        <>
            <div className="py-10 px-5">

                <h2 className="text-2xl font-bold">
                    Now Showing in Indore
                </h2>

                {/* FILTER TABS */}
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


                {/* MOVIE CARDS */}
                <div className="w-full flex justify-center flex-wrap gap-5 gap-y-9">

                    {movies.map((movie) => (

                        <div
                            key={movie.id}
                            onClick={() => openModal(movie)}
                            className="w-[300px] small border border-gray-200 rounded-2xl
                         cursor-pointer hover:scale-105 transition"

                        >

                            <img
                                src={movie.poster}
                                alt={movie.title}
                                className="w-full h-[380px] object-cover rounded-t-2xl"
                            />

                            <div className="px-2 my-3">
                                <p className="font-bold text-xl">
                                    {movie.title}
                                </p>

                                <p className="text-gray-500">
                                    {movie.genre}
                                </p>
                            </div>

                        </div>

                    ))}

                </div>

            </div>

            {/* ✅ MOVIE MODAL */}
            <ModalMovie
                show={showModal}
                movie={selectedMovie}
                close={() => setShowModal(false)}
            />
        </>
    );
}

export default NowShow;
