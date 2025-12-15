import React from "react";

function Modal({ show, close }) {

    if (!show) return null;

    return (
        <div className={`fixed inset-0 bg-black/40 flex items-center justify-center z-50 `} >
            <div className={`bg-white p-6 rounded-lg w-[90%] h-[80%]  `} onMouseLeave={close}>

                <h2 className="font-bold text-lg mb-4">
                    Modal Popup
                </h2>

                <p className="mb-4">
                    Your modal is now opening from Navbar click ✅
                </p>

                {/* <button
                    onMouseLeave={close}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    Close
                </button> */}

            </div>
        </div >
    );
}

export default Modal;
