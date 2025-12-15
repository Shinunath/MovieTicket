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

        // for Home, Orders etc.
        setShowMovieModal(false);
        setShowTheatreModal(false);
    };

    return (
        <header className="w-full border-b fixed top-0 left-0 z-50 bg-white">

            <div className="flex items-center justify-between h-[80px] px-6">

                {/* Logo */}
                <NavLink to="/" className="w-32 p-3 cursor-pointer">
                    <img src="logo.jpeg" alt="logo" className="w-full" />
                </NavLink>

                {/* Desktop Menu */}
                <nav className="hidden md:block">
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

                {/* Search */}
                <div className="hidden md:flex border border-gray-300 rounded-xl px-2">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="outline-none px-2 w-40"
                        onClick={() => setShowSearch(true)}
                    />
                </div>

                {/* User */}
                <NavLink  className="hidden md:block w-10 cursor-pointer" onClick={() => setShowLogin(true)}>
                    <img src="/usericon.jpeg" alt="user" className="w-full rounded-full" />
                </NavLink>

            </div>

            {/* ✅ Correct modals */}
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
