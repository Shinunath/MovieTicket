import React from "react";

function LoginModal({ isOpen, onClose }) {

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
            onClick={onClose}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="bg-white w-full max-w-md rounded-2xl p-8 shadow-xl text-center"
            >

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute right-5 top-3 text-lg"
                >
                    ✕
                </button>

                {/* Logo */}
                <div className="flex justify-center mb-6">
                    <img
                        src="/logo.jpeg"
                        alt="logo"
                        className="h-12 object-contain"
                    />
                </div>

                {/* Title */}
                <h2 className="text-xl font-bold mb-1">
                    Enter your mobile number
                </h2>

                {/* Subtitle */}
                <p className="text-gray-500 text-sm mb-6">
                    If you don’t have an account yet, we’ll create one for you
                </p>

                {/* Mobile input row */}
                <div className="flex items-center gap-2 justify-center mb-6">

                    <select className="border px-3 py-2 rounded-lg">
                        <option>🇮🇳 +91</option>
                        <option>🇺🇸 +1</option>
                        <option>🇬🇧 +44</option>
                    </select>

                    <input
                        type="tel"
                        maxLength={10}
                        placeholder="Enter mobile number"
                        className="border px-4 py-2 rounded-lg w-full focus:outline-none"
                    />

                </div>

                {/* Continue Button */}
                <button
                    className="bg-black text-white w-full py-3 rounded-xl font-semibold"
                >
                    Continue
                </button>


                {/* Terms text */}
                <p className="text-xs text-gray-400 mt-5">
                    By continuing, you agree to our{" "}
                    <span className="underline cursor-pointer">Terms of Service</span>{" "}
                    &{" "}
                    <span className="underline cursor-pointer">Privacy Policy</span>
                </p>

            </div>
        </div>
    );
}

export default LoginModal;
