import React from "react";
import { Phone, MessageCircleQuestion } from "lucide-react";

function Footer() {
    return (
        <footer className="w-full bg-gray-100 py-6 px-8">

            <div className="flex items-center justify-between flex-wrap gap-6">

                {/* ✅ LEFT - DOWNLOAD SECTION */}
                <div className="flex items-center gap-4">
                    <h3 className="font-semibold text-lg">Download App</h3>

                    {/* Google Play */}
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                        alt="Google Play"
                        className="h-10 cursor-pointer"
                    />

                    {/* Apple App Store */}
                    <img
                        src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                        alt="App Store"
                        className="h-10 cursor-pointer"
                    />
                </div>

                {/* ✅ RIGHT - ACTION BUTTONS */}
                <div className="flex items-center gap-8">

                    <div className="flex flex-col items-center cursor-pointer">
                        <div className="w-12 h-12 bg-white border shadow-sm 
                            rounded-full flex items-center justify-center">
                            <Phone size={18} />
                        </div>
                        <p className="text-sm mt-1">Customer Care</p>
                    </div>

                    <div className="flex flex-col items-center cursor-pointer">
                        <div className="w-12 h-12 bg-white border shadow-sm 
                            rounded-full flex items-center justify-center">
                            <MessageCircleQuestion size={18} />
                        </div>
                        <p className="text-sm mt-1">FAQ</p>
                    </div>

                </div>

            </div>

        </footer>
    );
}

export default Footer;
