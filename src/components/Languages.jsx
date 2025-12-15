import React, { useRef } from "react";
import languages from "./LangArray";

function LanguageScroll() {

    const scrollRef = useRef(null);

    const scrollLeft = () => {
        scrollRef.current.scrollBy({
            left: -250,
            behavior: "smooth"
        });
    };

    const scrollRight = () => {
        scrollRef.current.scrollBy({
            left: 250,
            behavior: "smooth"
        });
    };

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
                    className="flex gap-3 overflow-x-auto  flex-nowrap scrollbar-hide px-12 no-scrollbar"
                >
                    {languages.map((lang, index) => (
                        <p
                            key={index}
                            className="border px-2 py-1 rounded-full whitespace-nowrap border-gray-300
                          "
                        >
                            {lang}
                        </p>
                    ))}
                </div>

             

            </div>

        </div>
    );
}

export default LanguageScroll;
