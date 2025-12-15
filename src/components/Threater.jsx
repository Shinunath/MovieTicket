import React from "react";
import Theatres from "./Theatres";

function ThreaterModal({ isOpen, onClose, theatres }) {

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 bg-black/40 z-50 flex justify-center pt-24"
            onClick={onClose}
        >
            <div
                className="bg-white w-full max-w-5xl p-8 rounded-lg shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >

                {/* Header */}
                <h2 className="text-xl font-bold mb-6">
                    Theatres in Indore
                </h2>

                {/* Theatre Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">

                    {Theatres.map((theatre) => (
                        <div
                            key={theatre.id}
                            className="border-b border-gray-300 py-2 cursor-pointer hover:bg-gray-50"
                        >
                            <p className="font-bold text-[15px]">
                                {theatre.name}, {theatre.location}
                            </p>
                        </div>
                    ))}

                </div>

            </div>
        </div>
    );
}

export default ThreaterModal;
