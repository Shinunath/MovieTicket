import React, { useState } from "react";
import movies from './Movies'

function SearchModal({ isOpen, onClose }) {

    const [search, setSearch] = useState("");

    // ✅ USE THIS DATA



    // ✅ DO NOT RENDER IF CLOSED
    if (!isOpen) return null;

    // ✅ Search logic
    const filteredItems =
        search === ""
            ? movies
            : movies.filter((item) =>
                item.title.toLowerCase().includes(search.toLowerCase())
            );

    return (
        <div
            className="fixed inset-0 bg-black/50 z-50 flex justify-center pt-16"
            onClick={onClose}
        >
            {/* Modal Box */}
            <div
                className="bg-white w-full max-w-5xl rounded-2xl p-6"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Search Input */}
                <input
                    type="text"
                    placeholder="Search movies..."
                    className="w-full border px-5 py-3 rounded-lg outline-none"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <h3 className="font-semibold mt-6 mb-4">
                    Trending in Ujjain
                </h3>

                {/* Movie List */}
                <div className="flex gap-8 flex-wrap">

                    {filteredItems.map((item) => (
                        <div
                            key={item.id}
                            className="flex gap-3 items-center cursor-pointer hover:bg-gray-100 p-3 rounded-lg"
                            onClick={() => alert(`Clicked: ${item.title}`)}
                        >
                            <img
                                src={item.poster}
                                alt={item.title}
                                className="w-14 h-16 rounded object-cover"
                            />

                            <div>
                                <p className="font-medium text-sm">{item.title}</p>
                                <p className="text-xs text-gray-500">{item.type}</p>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </div>
    );
}

export default SearchModal;
