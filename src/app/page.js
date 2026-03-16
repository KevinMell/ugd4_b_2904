'use client';
import React, { useState, useEffect } from 'react';
import GameBoard from '../components/GameBoard';
import ScoreBoard from '../components/ScoreBoard';
import { GiCardJoker } from 'react-icons/gi';
import { FaAppleAlt, FaLemon, FaHeart, FaStar, FaCar, FaBolt, FaMoon, FaGem } from 'react-icons/fa';

const ALL_ICONS = [
    { icon: FaAppleAlt, color: '#ef4444' },
    { icon: FaLemon, color: '#eab308' },
    { icon: FaHeart, color: '#ec4899' },
    { icon: FaStar, color: '#f97316' },
    { icon: FaCar, color: '#3b82f6' },
    { icon: FaBolt, color: '#eab308' },
    { icon: FaMoon, color: '#a855f7' },
    { icon: FaGem, color: '#06b6d4' },
];

const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
};

const createCards = (pairCount) => {
    const selectedIcons = ALL_ICONS.slice(0, pairCount);
    const paired = selectedIcons.flatMap((item, index) => [
        { id: index * 2, icon: item.icon, color: item.color, pairId: index },
        { id: index * 2 + 1, icon: item.icon, color: item.color, pairId: index },
    ]);
    return shuffleArray(paired);
};

export default function Home() {
    const [difficulty, setDifficulty] = useState(4); 
    const [timer, setTimer] = useState(0);
    const [isTimerActive, setIsTimerActive] = useState(false);

    const [cards, setCards] = useState([]);
    const [flippedCards, setFlippedCards] = useState([]);
    const [matchedCards, setMatchedCards] = useState([]);
    const [moves, setMoves] = useState(0);

    useEffect(() => {
        setCards(createCards(difficulty));
    }, [difficulty]);

    useEffect(() => {
        let interval = null;
        if (isTimerActive && matchedCards.length < difficulty * 2) {
            interval = setInterval(() => {
                setTimer((time) => time + 1);
            }, 1000);
        } else {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isTimerActive, matchedCards.length, difficulty]);

    useEffect(() => {
        if (flippedCards.length === 2) {
            const [firstId, secondId] = flippedCards;
            const firstCard = cards.find(c => c.id === firstId);
            const secondCard = cards.find(c => c.id === secondId);

            setMoves(prev => prev + 1);

            if (firstCard.pairId === secondCard.pairId) {
                setMatchedCards(prev => [...prev, firstId, secondId]);
                setFlippedCards([]);
            } else {
                const timerDelay = setTimeout(() => {
                    setFlippedCards([]);
                }, 800);
                return () => clearTimeout(timerDelay);
            }
        }
    }, [flippedCards, cards]);

    const handleCardFlip = (id) => {
        if (!isTimerActive && matchedCards.length < difficulty * 2) {
            setIsTimerActive(true);
        }
        if (flippedCards.length < 2 && !flippedCards.includes(id)) {
            setFlippedCards(prev => [...prev, id]);
        }
    };

    const resetGame = (newDifficulty = difficulty) => {
        setDifficulty(newDifficulty);
        setCards(createCards(newDifficulty));
        setFlippedCards([]);
        setMatchedCards([]);
        setMoves(0);
        setTimer(0);
        setIsTimerActive(false);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-900 p-4 font-sans">
            {/* Judul dengan Animasi Bergerak Atas Turun (Bounce) */}
            <h1 className="text-4xl md:text-5xl font-extrabold mb-8 text-white drop-shadow-lg flex items-center gap-3 tracking-wider animate-bounce">
                <GiCardJoker className="text-yellow-400 text-5xl" />
                Memory Card
            </h1>

            <ScoreBoard 
                moves={moves}
                matchedCount={matchedCards.length / 2}
                totalPairs={difficulty}
                onReset={resetGame}
                timer={timer}
                currentDifficulty={difficulty}
            />

            <div className="bg-white/5 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-white/10 mt-2 transition-all duration-500">
                <GameBoard 
                    cards={cards}
                    flippedCards={flippedCards}
                    matchedCards={matchedCards}
                    onFlip={handleCardFlip}
                />
            </div>
        </div>
    );
}