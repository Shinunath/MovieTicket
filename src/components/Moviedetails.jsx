import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import movies from "../data/movies.json";



export default function MovieDetails() {
    const { id } = useParams();
    const movie = movies.find((m) => m.id === Number(id));

    const [selectedDate, setSelectedDate] = useState(0);

    const dates = [
        { day: "Wed", date: "3", month: "DEC" },
        { day: "Thu", date: "4", month: "DEC" },
        { day: "Fri", date: "5", month: "DEC" },
    ];

    const languages = [
        "Hindi Movies",
        "English Movies",
        "Telugu Movies",
        "Tamil Movies",
        "Kannada Movies",
        "Bengali Movies",
        "Bhojpuri Movies",
        "Malayalam Movies",
        "Odia Movies",
    ];

    const genres = [
        "Comedy Movies",
        "Action Movies",
        "Drama Movies",
        "Romance Movies",
        "Horror Movies",
        "Thriller Movies",
        "Crime Movies",
        "Mystery Movies",
        "Biography Movies",
    ];
        
    const nowShowing = [
        "Tere Ishk Mein",
        "Dhurandhar",
        "De De Pyaar De 2",
        "Zootopia 2",
        "Mastiii 4",
        "120 Bahadur",
    ];

    if (!movie) {
        return (
            <h2 className="text-center text-2xl font-bold py-20">Movie Not Found!</h2>
        );
    }

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="w-[60%] mt-[70px] mx-auto p-6 md:p-10">


            <div className="grid md:grid-cols-2 gap-10 mb-14">
                <img
                    src={movie.image}
                    alt={movie.title}
                    className="w-full h-[450px] object-cover rounded-xl shadow-lg"
                />

                <div>
                    <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
                    <p className="text-gray-600 mb-1">{movie.genre.join(" • ")}</p>
                    <p className="text-gray-500">Languages: {movie.lang.join(", ")}</p>

                    <p className="text-yellow-600 font-semibold text-lg mt-2">
                        {movie.rating}
                    </p>

                    <p className="text-gray-400 mt-1">
                        {movie.duration} • {movie.release} • {movie.format.join(", ")}
                    </p>

                    <p className="text-gray-700 leading-relaxed mt-4">{movie.description}</p>

                    <button className="mt-6 bg-red-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-red-700">
                        Book Tickets
                    </button>
                </div>
            </div>


            <div className="flex items-center gap-3 border-b pb-6">
                {dates.map((d, i) => (
                    <div
                        key={i}
                        onClick={() => setSelectedDate(i)}
                        className={`px-6 py-3 rounded-xl border cursor-pointer text-center transition
            ${selectedDate === i ? "bg-black text-white" : "bg-white"}
          `}
                    >
                        <p className="text-xs">{d.month}</p>
                        <p className="text-2xl font-bold">{d.date}</p>
                        <p className="text-sm">{d.day}</p>
                    </div>
                ))}

            </div>


            <h2 className="text-xl font-semibold mt-10 mb-4">
                Explore Latest Movies in Indore by Language
            </h2>
            <div className="flex gap-3 flex-wrap mb-10">
                {languages.map((lang, i) => (
                    <span key={i} className="px-5 py-2 rounded-full border bg-white hover:bg-gray-100 cursor-pointer">
                        {lang}
                    </span>
                ))}
            </div>


            <h2 className="text-xl font-semibold mb-4">
                Explore Latest Movies in Indore by Genre
            </h2>
            <div className="flex gap-3 flex-wrap mb-10">
                {genres.map((genre, i) => (
                    <span key={i} className="px-5 py-2 rounded-full border bg-white hover:bg-gray-100 cursor-pointer">
                        {genre}
                    </span>
                ))}
            </div>


            <h2 className="text-xl font-semibold mb-4">Now Showing in Indore</h2>
            <div className="flex gap-3 flex-wrap">
                {nowShowing.map((movie, i) => (
                    <span key={i} className="px-5 py-2 rounded-full border bg-white hover:bg-gray-200 cursor-pointer">
                        {movie}
                    </span>
                ))}
            </div>
        </div>
    );
}