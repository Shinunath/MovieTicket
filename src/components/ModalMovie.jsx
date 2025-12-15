import React from "react";

function ModalMovie({ show, movie, close }) {
    if (!show || !movie) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center overflow-auto py-10 z-50" onClick={close}>

            <div className="bg-white w-[90%] h-[750px] md:w-[950px] rounded-xl shadow-2xl p-7">

                {/* TOP SECTION */}
                <div className="flex flex-col md:flex-row gap-8">

                    {/* LEFT IMAGE */}
                    <img
                        src={movie.poster}
                        alt={movie.title}
                        className="w-[200px] h-[300px] object-cover rounded-xl"
                    />

                    {/* RIGHT INFO */}
                    <div>
                        <h1 className="text-3xl font-bold">{movie.title}</h1>

                        <p className="text-gray-600 mt-2">
                            {movie.certificate} | {movie.language} | {movie.duration}
                        </p>

                        <button
                            className="mt-4 px-5 py-2 border hover:bg-gray-100 rounded-lg"
                        >
                            View details
                        </button>

                        {/* Warning Box */}
                        <div className="mt-6 p-4 bg-yellow-100 rounded-lg">
                            <p className="font-semibold text-yellow-700">{movie.description}</p>
                        </div>
                    </div>
                </div>

                {/* DATE SELECTOR */}
                <div className="flex gap-5 mt-8 overflow-x-auto pb-3">
                    {movie.dates.map((d, i) => (
                        <div
                            key={i}
                            className="text-center border px-4 py-2 rounded-xl cursor-pointer hover:bg-black hover:text-white transition"
                        >
                            <p className="text-sm text-gray-500">{d.month}</p>
                            <h2 className="text-xl font-bold">{d.date}</h2>
                            <p className="text-sm">{d.day}</p>
                        </div>
                    ))}
                </div>

                {/* FILTER BUTTONS */}
                <div className="flex flex-wrap gap-4 mt-5">
                    {movie.filters.map((f, i) => (
                        <button
                            key={i}
                            className="border px-4 py-2 rounded-lg hover:bg-gray-100"
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* STATUS COLORS */}
                <div className="flex items-center gap-6 mt-6 text-sm">
                    <span className="flex items-center gap-2">
                        <span className="w-4 h-4 bg-green-500 rounded-full"></span>
                        Available
                    </span>
                    <span className="flex items-center gap-2">
                        <span className="w-4 h-4 bg-yellow-400 rounded-full"></span>
                        Filling Fast
                    </span>
                    <span className="flex items-center gap-2">
                        <span className="w-4 h-4 bg-red-500 rounded-full"></span>
                        Almost Full
                    </span>
                </div>

                {/* THEATRE LIST */}
                <div className="mt-10">
                    {movie.theatres.map((t, index) => (
                        <div key={index} className="mb-10">

                            <div className="flex justify-between items-center">
                                <h2 className="text-xl font-semibold">{t.name}</h2>
                                <span className="cursor-pointer text-gray-400 text-2xl">♡</span>
                            </div>

                            <p className="text-gray-500 text-sm">
                                {t.distance} | {t.type}
                            </p>

                            {/* Show Timings */}
                            <div className="flex gap-5 mt-4 flex-wrap">
                                {t.shows.map((s, i) => (
                                    <div
                                        key={i}
                                        className={`border px-4 py-2 rounded-xl cursor-pointer
                      ${s.status === "available" ? "text-green-600" : ""}
                      ${s.status === "filling" ? "text-yellow-600" : ""}
                      ${s.status === "almost" ? "text-red-600" : ""}
                    `}
                                    >
                                        {s.time}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* CLOSE BUTTON */}

            </div>
        </div>
    );
}

export default ModalMovie;
