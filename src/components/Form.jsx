import React from 'react'
export default function Form() {
    const [formdata, setFormdata] = React.useState({
        name: "",
        genre: [],
        releaseDate: "",
        duration: "",
        language: "",
        category: "",
        isReleased: false,
        poster: null,
        video: null,
        theatres: []

    })

    const handlechange = (e) => {

        setFormdata({
            ...formdata
            , [e.target.name]: e.target.value
        })
    }

    const handlesubmit = async (e) => {
        e.posterDefault();
        if (formdata.poster && formdata.video) {
            const res = await fetch("http://localhost:3000/api/movie/createmovie", {
                mathod: "POST",
                headers: {
                    "Content-Type": "multipart/form-data"
                },
                body: JSON.stringify(formdata)
            });
            const data = await res.json();
            console.log(data)

        }

    }



    return (
        <>
            <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
                <form className="bg-white shadow-lg rounded-xl p-6 w-full max-w-3xl space-y-5" onSubmit={handlesubmit}>

                    <h2 className="text-2xl font-bold text-gray-800 text-center">
                        Add New Movie
                    </h2>


                    <div>
                        <label className="block text-sm font-medium text-gray-700">Movie Name</label>
                        <input onChange={handlechange} name="name" type="text" placeholder="Enter movie name"
                            className="mt-1 w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500" />
                    </div>


                    <div>
                        <label className="block text-sm font-medium text-gray-700">Genre</label>
                        <input onChange={handlechange} name="genre" type="text" placeholder="Action, Drama, Thriller"
                            className="mt-1 w-full border rounded-lg px-3 py-2" />
                        <p className="text-xs text-gray-500 mt-1">Separate genres with commas</p>
                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Release Date</label>
                            <input onChange={handlechange} type="date" name="releaseDate"
                                className="mt-1 w-full border rounded-lg px-3 py-2" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Duration</label>
                            <input onChange={handlechange} type="text" placeholder="2h 30m" name="duration"
                                className="mt-1 w-full border rounded-lg px-3 py-2" />
                        </div>
                    </div>


                    <div>
                        <label className="block text-sm font-medium text-gray-700">Language</label>
                        <input onChange={handlechange} type="text" placeholder="Hindi, English" name="language"
                            className="mt-1 w-full border rounded-lg px-3 py-2" />
                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Category</label>
                            <select
                                className="mt-1 w-full border rounded-lg px-3 py-2 bg-white" name="category">
                                <option>Select category</option>
                                <option>Movie</option>
                                <option>Web Series</option>
                            </select>
                        </div>

                        <div className="flex items-center gap-2 mt-6">
                            <input onChange={handlechange} type="checkbox" className="w-4 h-4" name="isReleased" />
                            <label className="text-sm font-medium text-gray-700">Released</label>
                        </div>
                    </div>


                    <div>
                        <label className="block text-sm font-medium text-gray-700">Poster Image</label>
                        <input onChange={handlechange} type="file" name="poster"
                            className="mt-1 w-full border rounded-lg px-3 py-2 bg-white" />
                    </div>


                    <div>
                        <label className="block text-sm font-medium text-gray-700">Trailer / Video</label>
                        <input onChange={handlechange} type="file" name="video"
                            className="mt-1 w-full border rounded-lg px-3 py-2 bg-white" />
                    </div>


                    <div>
                        <label className="block text-sm font-medium text-gray-700">Theatres</label>
                        <input onChange={handlechange} type="text" placeholder="PVR, INOX, Cinepolis" name="theaters"
                            className="mt-1 w-full border rounded-lg px-3 py-2" />
                        <p className="text-xs text-gray-500 mt-1">Comma separated theatre names</p>
                    </div>


                    <button
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition">
                        Create Movie
                    </button>

                </form>
            </div>

        </>
    )
}