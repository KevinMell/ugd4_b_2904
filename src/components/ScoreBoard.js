import React from 'react';
import { FaClock, FaMousePointer, FaCheck, FaSyncAlt, FaRedo, FaSmile, FaMeh, FaFire } from 'react-icons/fa';

function ScoreBoard({ moves, matchedCount, totalPairs, onReset, timer, currentDifficulty }) {
    const isGameComplete = matchedCount === totalPairs;

    const formatTime = (totalSeconds) => {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };

    return (
        <div className="text-center w-full max-w-md mx-auto mb-4">
            
            {/* Difficulty Selector dengan Efek Hover Seperti Kartu Tanda Tanya */}
            <div className="flex justify-center gap-3 mb-6">
                {[
                    { label: 'Easy (4)', val: 4, icon: FaSmile },
                    { label: 'Medium (6)', val: 6, icon: FaMeh },
                    { label: 'Hard (8)', val: 8, icon: FaFire }
                ].map((level) => {
                    const Icon = level.icon;
                    return (
                        <button
                            key={level.val}
                            onClick={() => onReset(level.val)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 transform ${
                                currentDifficulty === level.val
                                    ? 'bg-yellow-400 text-indigo-950 shadow-md scale-105' // Tombol yang dipilih tetap kuning
                                    : 'bg-white/10 border border-white/20 text-white hover:bg-gradient-to-br hover:from-purple-500 hover:to-indigo-600 hover:scale-110 hover:shadow-xl' // Hover persis seperti kartu ?
                            }`}
                        >
                            <Icon className={currentDifficulty === level.val ? 'text-lg' : 'text-lg opacity-70'} />
                            {level.label}
                        </button>
                    );
                })}
            </div>

            {/* Skor dan Timer */}
            <div className="flex justify-center gap-4 mb-6">
                <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl flex-1 border border-white/5 shadow-lg">
                    <p className="text-xs text-indigo-300 flex items-center justify-center gap-2 mb-1 uppercase tracking-wider font-semibold">
                        <FaClock className="text-indigo-400 animate-pulse" /> Waktu
                    </p>
                    <p className="text-3xl font-black text-white">{formatTime(timer)}</p>
                </div>

                <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl flex-1 border border-white/5 shadow-lg">
                    <p className="text-xs text-indigo-300 flex items-center justify-center gap-2 mb-1 uppercase tracking-wider font-semibold">
                        <FaMousePointer className="text-indigo-400" /> Percobaan
                    </p>
                    <p className="text-3xl font-black text-white">{moves}</p>
                </div>

                <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl flex-1 border border-white/5 shadow-lg">
                    <p className="text-xs text-indigo-300 flex items-center justify-center gap-2 mb-1 uppercase tracking-wider font-semibold">
                        <FaCheck className="text-indigo-400" /> Ditemukan
                    </p>
                    <p className="text-3xl font-black text-white">{matchedCount}/{totalPairs}</p>
                </div>
            </div>

            {/* Pesan Menang */}
            <div className="min-h-[60px] flex flex-col items-center justify-center">
                {isGameComplete ? (
                    <div className="bg-indigo-900/80 px-6 py-3 rounded-xl border border-yellow-400/30 shadow-xl mb-4">
                        <p className="text-yellow-300 font-bold text-md">
                            🎉 Selamat! Selesai dalam waktu {formatTime(timer)} dengan {moves} percobaan!
                        </p>
                    </div>
                ) : (
                    <div className="mb-4"></div>
                )}
                
                <button
                    onClick={() => onReset(currentDifficulty)}
                    className="px-8 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-indigo-950 font-black rounded-full hover:scale-105 hover:shadow-[0_0_20px_rgba(250,204,21,0.5)] active:scale-95 transition-all duration-300 flex items-center gap-3 mx-auto"
                >
                    {isGameComplete ? <FaRedo className="text-lg animate-spin" /> : <FaSyncAlt className="text-lg" />}
                    {isGameComplete ? 'Main Lagi' : 'Acak Ulang'}
                </button>
            </div>
        </div>
    );
}

export default ScoreBoard;