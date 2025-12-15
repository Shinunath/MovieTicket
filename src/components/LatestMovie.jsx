import React, { useRef } from "react";
import movielist from "./Movielatest.js";

function LatestMovie() {

    const scrollRef = useRef(null);





    return (
        <div className="w-full px-8 py-6">

            {/* ✅ HEADER */}
            <h2 className="text-xl font-semibold mb-4">
                Explore Latest Movies in Indore by Language
            </h2>

            {/* ✅ SCROLL AREA */}
            <div className="relative">


                {/* SCROLL CONTAINER */}
                <div
                    ref={scrollRef}
                    className="flex gap-3 overflow-x-auto no-scrollbar flex-nowrap scroll-smooth px-12"
                >
                    {movielist.map((movie, index) => (
                        <p
                            key={index}
                            className="border px-2 py-1 rounded-full whitespace-nowrap border-gray-300
                          "
                        >
                            {movie}
                        </p>
                    ))}
                </div>



            </div>

        </div>
    );
}

export default LatestMovie;
