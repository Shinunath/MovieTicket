import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const movies = [
    {
        id: 1,

        genre: ["Sci-Fi", "Thriller"],

        lang: ["English", "Hindi"],
        duration: "2h 28m",
        release: "2010",
        format: ["2D", "IMAX"],
        title: "Inception",
        rating: "8.8",
        image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4"
        ,
        description:
            "A skilled thief uses dream-sharing technology to steal secrets from deep within the subconscious.",
        cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Tom Hardy"],
        crew: ["Christopher Nolan (Director)", "Hans Zimmer (Music)"],
        theaters: [
            { name: "INOX Treasure Island", shows: ["9:00 AM", "1:15 PM", "6:30 PM"] },
            { name: "PVR Phoenix Mall", shows: ["10:00 AM", "3:00 PM", "9:45 PM"] },
        ],
    },

    {
        id: 2,

        genre: ["Sci-Fi", "Adventure"],

        lang: ["English"],
        duration: "2h 49m",
        release: "2014",
        format: ["2D", "IMAX 70mm"],
        title: "Avengers: Endgame",
        rating: "8.4",
        image: "https://images.unsplash.com/photo-1542204165-65bf26472b9b",
        description:
            "A team travels through a wormhole in space in an attempt to ensure humanity's survival.",
        cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
        crew: ["Christopher Nolan (Director)", "Hans Zimmer (Music)"],
        theaters: [
            { name: "Carnival Cinemas", shows: ["11:00 AM", "4:30 PM", "8:15 PM"] },
            { name: "PVR Indore", shows: ["12:30 PM", "5:00 PM", "10:00 PM"] },
        ],
    },
    {
        id: 3,

        genre: ["Sci-Fi", "Adventure"],

        lang: ["English"],
        duration: "2h 49m",
        release: "2014",
        format: ["2D", "IMAX 70mm"],
        title: "Interstellar",
        rating: "8.6",
        image: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78",
        description:
            "A team travels through a wormhole in space in an attempt to ensure humanity's survival.",
        cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
        crew: ["Christopher Nolan (Director)", "Hans Zimmer (Music)"],
        theaters: [
            { name: "Carnival Cinemas", shows: ["11:00 AM", "4:30 PM", "8:15 PM"] },
            { name: "PVR Indore", shows: ["12:30 PM", "5:00 PM", "10:00 PM"] },
        ],
    },


    {
        id: 4,

        genre: ["Sci-Fi", "Adventure"],

        lang: ["English"],
        duration: "2h 49m",
        release: "2014",
        format: ["2D", "IMAX 70mm"],

        title: "Avatar",
        rating: "7.8",
        image: "https://images.unsplash.com/photo-1606112219348-204d7d8b94ee",

        description:
            "A team travels through a wormhole in space in an attempt to ensure humanity's survival.",
        cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
        crew: ["Christopher Nolan (Director)", "Hans Zimmer (Music)"],
        theaters: [
            { name: "Carnival Cinemas", shows: ["11:00 AM", "4:30 PM", "8:15 PM"] },
            { name: "PVR Indore", shows: ["12:30 PM", "5:00 PM", "10:00 PM"] },
        ],
    },
];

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