import React, { useState, useEffect } from "react";
// import Theatres from "./Theatres";

function ThreaterModal({ isOpen, onClose, theatres }) {
    const [theater, setTheatre] = useState([])

    const getdata = async () => {
        let res = await fetch("http://localhost:3000/api/theatres/gettheatres");
        let data = await res.json();
        setTheatre(data.data);
        console.log(data.data);
    }

    useEffect(() => {
        getdata();
    }, [])

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 bg-black/40 z-50 flex justify-center pt-20"
            onClick={onClose}
        >
            <div
                className="bg-white w-full h-fit max-w-5xl p-8 rounded-lg shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >


                <h2 className="text-xl font-bold mb-6">
                    Theatres in Indore
                </h2>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">

                    {theater.map((theatre) => (
                        <div
                            key={theatre.id}
                            className="border-b border-gray-300 py-2 cursor-pointer hover:bg-gray-50"
                        >
                            <p className="font-bold text-[15px]">
                                {theatre.name}, {theatre.location},{theatre.city}
                            </p>
                        </div>
                    ))}

                </div>

            </div>
        </div>
    );
}

export default ThreaterModal;
