import React from 'react';
import { FaQuestion } from 'react-icons/fa';

function Card({ card, isFlipped, isMatched, onFlip }) {
    const handleClick = () => {
        if (!isFlipped && !isMatched) {
            onFlip(card.id);
        }
    };

    const isOpen = isFlipped || isMatched;
    const IconComponent = card.icon;

    // Desain animasi dan efek hover baru (Sesuai Syarat UGD)
    const cardClass = `w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center text-3xl sm:text-4xl rounded-2xl cursor-pointer select-none transition-all duration-500 transform
    ${isOpen 
        ? 'bg-slate-100 shadow-[inset_0_-4px_6px_rgba(0,0,0,0.1)] scale-100 rotate-y-180' 
        : 'bg-gradient-to-br from-fuchsia-600 to-indigo-600 shadow-lg hover:-translate-y-2 hover:shadow-[0_10px_20px_rgba(192,38,211,0.4)] hover:brightness-110 active:scale-90'}
    ${isMatched ? 'opacity-50 ring-4 ring-green-400/50 scale-95' : ''}`;

    return (

        <div onClick={handleClick} className="perspective-1000">
            <div className={cardClass}>
                {isOpen ? (
                    <span className="animate-bounce-once drop-shadow-md">
                        <IconComponent style={{ color: card.color }} />
                    </span>
                ) : (
                    <FaQuestion className="text-white/40 text-2xl" />
                )}
            </div>
        </div>
    );
}

export default Card;