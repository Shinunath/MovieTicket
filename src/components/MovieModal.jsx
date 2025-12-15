function MovieModal({ isOpen, onClose, movies }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 pt-24" >
            <div
                className="bg-white w-11/12 max-w-8xl rounded-lg shadow-lg p-6 relative"
                onClick={(e) => e.stopPropagation()}
                onMouseLeave={onClose}// prevent closing when clicking inside modal
            >


                <h2 className="text-2xl font-bold mb-4">Now Playing</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
                    {movies.map((movie) => (
                        <div
                            key={movie.id}
                            className="flex items-center gap-3 p-2 rounded hover:bg-gray-100 cursor-pointer"
                        >
                            <div className="w-[70px]">
                                <img
                                    src={movie.poster}
                                    alt={movie.title}
                                    className="w-[100%] h-20 rounded object-cover"
                                />
                            </div>
                            <div>
                                <p className="font-semibold">{movie.title}</p>
                                <p className="text-sm text-gray-600">{movie.genre}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
export default MovieModal;