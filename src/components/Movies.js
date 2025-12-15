// const movies = [
//     {
//         id: 1,
//         title: "Avengers: Endgame",
//         genre: "Action / Sci-Fi",
//         poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
//         bg: "https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg"
//     },
//     {
//         id: 2,
//         title: "Joker",
//         genre: "Drama / Thriller",
//         poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
//         bg: "https://image.tmdb.org/t/p/original/n6bUvigpRFqSwmPp1m2YADdbRBc.jpg"
//     },
//     {
//         id: 3,
//         title: "Inception",
//         genre: "Sci-Fi / Thriller",
//         poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
//         bg: "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg"
//     },
//     {
//         id: 4,
//         title: "Spider-Man: No Way Home",
//         genre: "Action / Adventure",
//         poster: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
//         bg: "https://image.tmdb.org/t/p/original/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg"
//     },
//     {
//         id: 5,
//         title: "Interstellar",
//         genre: "Sci-Fi / Drama",
//         poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
//         bg: "https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"
//     },
//     {
//         id: 6,
//         title: "The Batman",
//         genre: "Action / Crime",
//         poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
//         bg: "https://image.tmdb.org/t/p/original/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg"
//     },
// ];

const movies = [
    {
        id: 1,
        title: "Avengers: Endgame",
        genre: "Action / Sci-Fi",
        poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
        bg: "https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
        certificate: "UA",
        language: "English",
        duration: "3 hr 2 min",
        description: "The Avengers assemble one final time to undo the damage caused by Thanos.",
        dates: [
            { day: "Thu", date: 11, month: "DEC" },
            { day: "Fri", date: 12, month: "DEC" }
        ],
        filters: ["Action", "IMAX", "3D"],
        theatres: [
            {
                name: "PVR Treasure Island Mall, Indore",
                distance: "3.2 km away",
                type: "Cancellable",
                shows: [
                    { time: "01:00 PM", status: "available" },
                    { time: "05:00 PM", status: "filling" },
                    { time: "09:00 PM", status: "almost" }
                ]
            }
        ]
    },

    {
        id: 2,
        title: "Joker",
        genre: "Drama / Thriller",
        poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
        bg: "https://image.tmdb.org/t/p/original/n6bUvigpRFqSwmPp1m2YADdbRBc.jpg",
        certificate: "A",
        language: "English",
        duration: "2 hr 2 min",
        description: "A gritty character study of a mentally troubled comedian who becomes the Joker.",
        dates: [
            { day: "Thu", date: 11, month: "DEC" },
            { day: "Fri", date: 12, month: "DEC" }
        ],
        filters: ["Thriller", "After 8 PM"],
        theatres: [
            {
                name: "Carnival Malhar Mega Mall, Indore",
                distance: "4.9 km away",
                type: "Non-cancellable",
                shows: [
                    { time: "06:30 PM", status: "available" },
                    { time: "09:15 PM", status: "filling" }
                ]
            }
        ]
    },

    {
        id: 3,
        title: "Inception",
        genre: "Sci-Fi / Thriller",
        poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
        bg: "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
        certificate: "UA",
        language: "English",
        duration: "2 hr 28 min",
        description: "A skilled thief enters dreams to steal secrets, but faces a mission like never before.",
        dates: [
            { day: "Thu", date: 11, month: "DEC" },
            { day: "Fri", date: 12, month: "DEC" }
        ],
        filters: ["Sci-Fi", "IMAX", "Thriller"],
        theatres: [
            {
                name: "INOX Sapna Sangeeta, Indore",
                distance: "5.1 km away",
                type: "Cancellable",
                shows: [
                    { time: "02:00 PM", status: "available" },
                    { time: "07:00 PM", status: "almost" }
                ]
            }
        ]
    },

    {
        id: 4,
        title: "Spider-Man: No Way Home",
        genre: "Action / Adventure",
        poster: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
        bg: "https://image.tmdb.org/t/p/original/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg",
        certificate: "UA",
        language: "English",
        duration: "2 hr 28 min",
        description: "Peter Parker seeks help from Doctor Strange after his identity is exposed.",
        dates: [
            { day: "Thu", date: 11, month: "DEC" },
            { day: "Fri", date: 12, month: "DEC" }
        ],
        filters: ["Action", "3D", "IMAX"],
        theatres: [
            {
                name: "PVR Phoenix Citadel, Indore",
                distance: "6.0 km away",
                type: "Cancellable",
                shows: [
                    { time: "12:30 PM", status: "available" },
                    { time: "04:45 PM", status: "filling" },
                    { time: "09:30 PM", status: "almost" }
                ]
            }
        ]
    },

    {
        id: 5,
        title: "Interstellar",
        genre: "Sci-Fi / Drama",
        poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        bg: "https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
        certificate: "UA",
        language: "English",
        duration: "2 hr 49 min",
        description: "A team of explorers travel through a wormhole in space to ensure humanity's survival.",
        dates: [
            { day: "Thu", date: 11, month: "DEC" },
            { day: "Fri", date: 12, month: "DEC" }
        ],
        filters: ["Sci-Fi", "IMAX"],
        theatres: [
            {
                name: "Raj Talkies, Indore",
                distance: "3.8 km away",
                type: "Cancellable",
                shows: [
                    { time: "11:00 AM", status: "available" },
                    { time: "03:00 PM", status: "filling" }
                ]
            }
        ]
    },

    {
        id: 6,
        title: "The Batman",
        genre: "Action / Crime",
        poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
        bg: "https://image.tmdb.org/t/p/original/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
        certificate: "UA",
        language: "English",
        duration: "2 hr 56 min",
        description: "Batman uncovers corruption in Gotham while pursuing a serial killer called The Riddler.",
        dates: [
            { day: "Thu", date: 11, month: "DEC" },
            { day: "Fri", date: 12, month: "DEC" }
        ],
        filters: ["Action", "After 8 PM"],
        theatres: [
            {
                name: "Carnival Malhar Mega Mall, Indore",
                distance: "4.9 km away",
                type: "Non-cancellable",
                shows: [
                    { time: "06:45 PM", status: "available" },
                    { time: "10:15 PM", status: "almost" }
                ]
            }
        ]
    }
];



export default movies;
