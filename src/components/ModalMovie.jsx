import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import ViewDetails from "./ViewDetail";

function ModalMovie({ show, close, movieName }) {
    const [movie, setMovie] = useState(null);
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    const getMovie = async () => {
        try {
            const res = await fetch(
                "http://localhost:4000/api/movie/getmovie/" + movieName
            );
            const data = await res.json();

            if (data.success) {
                setMovie(data.data);
            } else {
                setMovie(null);
            }
        } catch (err) {
            console.error(err);
            setMovie(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (show && movieName) {
            setLoading(true);
            getMovie();
        }
    }, [show, movieName]);

    if (!show) return null;

    return (
        <div
            className="fixed inset-0 bg-black/60 z-50 flex justify-center items-start py-10"
            onClick={close}
        >
            <div
                className="bg-white w-[95%] md:w-[1000px] rounded-xl shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                {loading ? (
                    <div className="p-6 text-center">Loading movie...</div>
                ) : movie ? (
                    <>
                        <div className="flex justify-between p-6 border-b">
                            <div className="flex gap-4">
                                <img
                                    src={movie.poster?.url}
                                    alt={movie.name}
                                    className="w-[120px] h-[180px] rounded-lg object-cover"
                                />

                                <div>
                                    <h1 className="text-2xl font-bold">{movie.name}</h1>
                                    <p className="text-gray-500 mt-1">
                                        {movie.certificate} • {movie.language} • {movie.duration}
                                    </p>

                                    <button
                                        onClick={() => setOpen(true)}
                                        className="border px-3 py-1 mt-3 rounded-lg"
                                    >
                                        View details
                                    </button>

                                    {open && (
                                        <ViewDetails
                                            movieName={movie.name}
                                            onClose={() => setOpen(false)}
                                        />
                                    )}
                                </div>
                            </div>

                            <button onClick={close}>
                                <X size={22} />
                            </button>
                        </div>

                        <div className="px-6 py-5">
                            <p className="text-gray-700">{movie.description}</p>
                        </div>
                    </>
                ) : (
                    <div className="p-6 text-red-500 text-center">
                        Movie not found
                    </div>
                )}
            </div>
        </div>
    );
}

export default ModalMovie;
