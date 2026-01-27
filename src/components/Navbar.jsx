import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import MovieModal from "./MovieModal";
import ThreaterModal from "./Threater";
import Movies from "./Movies";
import LoginModal from "./LoginModal.jsx";
import SearchModal from "./SearchModal.jsx";

function Navbar() {

    const [showMovieModal, setShowMovieModal] = useState(false);
    const [showTheatreModal, setShowTheatreModal] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [showSearch, setShowSearch] = useState(false);

    const navItems = [
        { name: "Home", path: "/" },
        { name: "Movies", path: "/movie" },
        { name: "Theatres", path: "/threater" },
        { name: "Orders", path: "/order" },
    ];

    const handleMouseEnter = (item) => {

        if (item.name === "Movies") {
            setShowMovieModal(true);
            setShowTheatreModal(false);
            console.log("Hovered Movies");
            return;
        }

        if (item.name === "Theatres") {
            setShowTheatreModal(true);
            setShowMovieModal(false);
            console.log("Hovered Theatres");
            return;
        }


        setShowMovieModal(false);
        setShowTheatreModal(false);
    };

    return (
        <header className="w-full border-b fixed top-0 left-0 z-50 bg-white">
            <div className="flex items-center justify-between h-[80px] px-6">
                <NavLink to="/" className="w-32 p-3 cursor-pointer">
                        <img src="logo.jpeg" alt="logo" className="w-full" />
                </NavLink>
                <nav className="nav_hidden">
                    <ul className="flex gap-12">
                        {navItems.map((item) => (
                            <li
                                key={item.path}
                                onMouseEnter={() => handleMouseEnter(item)}
                                className="cursor-pointer"
                            >
                                <NavLink className="font-semibold" to={item.path}>
                                    {item.name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="flex items-center border border-gray-300 rounded-xl px-2" id="hidden">
                    <i className="fa-solid fa-magnifying-glass"></i>
                    <input
                        type="text"
                        placeholder="Search..."
                        className="outline-none px-2 w-80 p-2 hidden"
                        onClick={() => setShowSearch(true)}
                    />
                </div>
                <NavLink className=" w-10 cursor-pointer nav_hidden" onClick={() => setShowLogin(true)}>
                    <img src="/usericon.jpeg" alt="user" className="w-full rounded-full" />
                </NavLink>
            </div>
            <div className="max-w-[100vw]" id="lower_input">
                <div className=" border border-gray-300 rounded-xl px-2 m-[15px] text-left">
                    <i className="fa-solid fa-magnifying-glass"></i>
                    <input
                        type="text"
                        placeholder="Search..."
                        className="outline-none px-2 w-80 p-2"
                        onClick={() => setShowSearch(true)}
                    />
                </div>
            </div>

            <MovieModal
                isOpen={showMovieModal}
                onClose={() => setShowMovieModal(false)}
                movies={Movies}
            />

            <ThreaterModal
                isOpen={showTheatreModal}
                onClose={() => setShowTheatreModal(false)}
            />

            <LoginModal
                isOpen={showLogin}
                onClose={() => setShowLogin(false)}
            />

            <SearchModal
                isOpen={showSearch}
                onClose={() => setShowSearch(false)}
            />

        </header>
    );
}

export default Navbar;