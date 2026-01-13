import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ChevronRight, RotateCcw, Sparkles } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import { simpleWords } from '../data/alphabetData';
import { speakWord, playCelebrationSound, playTryAgainSound } from '../utils/speech';

interface WordBuilderPageProps {
  onWordComplete?: (word: string) => void;
}

const WordBuilderPage = ({ onWordComplete }: WordBuilderPageProps) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [placedLetters, setPlacedLetters] = useState<(string | null)[]>([null, null, null]);
  const [availableLetters, setAvailableLetters] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);
    const [showCelebration, setShowCelebration] = useState(false);
    const [showReward, setShowReward] = useState(false);
  const [showError, setShowError] = useState(false);

  const { animationsEnabled, soundEnabled, darkMode } = useSettings();
  const currentWord = simpleWords[currentWordIndex];

  // Initialize available letters when the word changes
  // Using useEffect rather than useState initializer to avoid render issues
  useEffect(() => {
    const shuffled = [...currentWord.letters].sort(() => Math.random() - 0.5);
    setAvailableLetters(shuffled);
  }, [currentWordIndex]);

  const handleLetterClick = (letter: string, index: number) => {
    const emptySlot = placedLetters.findIndex((l) => l === null);
    if (emptySlot !== -1) {
      const newPlaced = [...placedLetters];
      newPlaced[emptySlot] = letter;
      setPlacedLetters(newPlaced);

      const newAvailable = [...availableLetters];
      newAvailable[index] = '';
      setAvailableLetters(newAvailable);

      if (newPlaced.every((l) => l !== null)) {
        const formedWord = newPlaced.join('').toLowerCase();
        if (formedWord === currentWord.word) {
          setIsComplete(true);
          setShowCelebration(true);
          setShowError(false);
          setShowReward(true);
          setTimeout(() => setShowReward(false), 1800);
          // Confetti burst for correct word
          confetti({
            particleCount: 90,
            spread: 70,
            origin: { y: 0.4 },
          });
          if (soundEnabled) {
            setTimeout(() => {
              speakWord(currentWord.word);
              playCelebrationSound();
            }, 300);
          }
          if (onWordComplete) {
            onWordComplete(currentWord.word);
          }
        } else {
          // Wrong order or word; notify and allow retry
          setIsComplete(false);
          setShowCelebration(false);
          setShowError(true);
          if (soundEnabled) {
            playTryAgainSound();
          }
        }
      }
    }
  };

  const handleSlotClick = (slotIndex: number) => {
    const letter = placedLetters[slotIndex];
    if (letter) {
      const emptyIndex = availableLetters.findIndex((l) => l === '');
      if (emptyIndex !== -1) {
        const newAvailable = [...availableLetters];
        newAvailable[emptyIndex] = letter;
        setAvailableLetters(newAvailable);

        const newPlaced = [...placedLetters];
        newPlaced[slotIndex] = null;
        setPlacedLetters(newPlaced);

        setIsComplete(false);
        setShowCelebration(false);
        setShowError(false);
          setShowReward(false);
      }
    }
  };

  const handleReset = () => {
    setPlacedLetters([null, null, null]);
    const shuffled = [...currentWord.letters].sort(() => Math.random() - 0.5);
    setAvailableLetters(shuffled);
    setIsComplete(false);
    setShowCelebration(false);
    setShowError(false);
      setShowReward(false);
  };

  const handleNext = () => {
    const nextIndex = (currentWordIndex + 1) % simpleWords.length;
    setCurrentWordIndex(nextIndex);
    setPlacedLetters([null, null, null]);
    const shuffled = [...simpleWords[nextIndex].letters].sort(() => Math.random() - 0.5);
    setAvailableLetters(shuffled);
    setIsComplete(false);
    setShowCelebration(false);
    setShowError(false);
      setShowReward(false);
  };

  return (
    <div className={`min-h-screen pb-24 pt-8 px-4 ${
      darkMode
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'
        : 'bg-gradient-to-br from-blue-50 via-pink-50 to-purple-50'
    }`}>
      <motion.div
        initial={animationsEnabled ? { opacity: 0, y: -20 } : {}}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto"
      >
        <h1 className={`text-4xl md:text-5xl font-bold text-center mb-4 ${
          darkMode ? 'text-white' : 'text-gray-800'
        }`}>
          Build a Word
        </h1>

        <p className={`text-center text-lg mb-8 ${
          darkMode ? 'text-gray-300' : 'text-gray-600'
        }`}>
          Tap the letters in order to spell the word
        </p>

        <div className={`p-8 rounded-3xl ${
          darkMode ? 'bg-gray-800' : 'bg-white'
        } shadow-xl`}>
          <div className="text-center mb-8">
            <div className="text-7xl mb-4">{currentWord.emoji}</div>
            <div className={`text-3xl font-bold ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Spell: {currentWord.word}
            </div>
          </div>

          <div className="flex justify-center gap-4 mb-8">
            {placedLetters.map((letter, index) => (
              <motion.div
                key={index}
                onClick={() => handleSlotClick(index)}
                className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl font-bold cursor-pointer ${
                  letter
                    ? darkMode
                      ? 'bg-blue-600 text-white'
                      : 'bg-blue-400 text-white'
                    : darkMode
                    ? 'bg-gray-700 border-2 border-gray-600'
                    : 'bg-gray-100 border-2 border-gray-300'
                } shadow-lg`}
                whileHover={animationsEnabled ? { scale: 1.05 } : {}}
                whileTap={animationsEnabled ? { scale: 0.95 } : {}}
              >
                {letter}
              </motion.div>
            ))}
          </div>

          {showCelebration && (
            <motion.div
              initial={animationsEnabled ? { scale: 0, opacity: 0 } : {}}
              animate={{ scale: 1, opacity: 1 }}
              className={`text-center mb-6 p-4 rounded-2xl ${
                darkMode ? 'bg-green-900/50' : 'bg-green-100'
              }`}
            >
              <Sparkles className={`inline mr-2 ${
                darkMode ? 'text-green-400' : 'text-green-600'
              }`} size={24} />
              <span className={`text-2xl font-bold ${
                darkMode ? 'text-green-400' : 'text-green-600'
              }`}>
                Perfect!
              </span>
              <Sparkles className={`inline ml-2 ${
                darkMode ? 'text-green-400' : 'text-green-600'
              }`} size={24} />
            </motion.div>
          )}

          {showError && (
            <motion.div
              initial={animationsEnabled ? { opacity: 0, y: 10 } : {}}
              animate={{ opacity: 1, y: 0 }}
              className={`text-center mb-6 p-3 rounded-2xl ${
                darkMode ? 'bg-red-900/50 text-red-300' : 'bg-red-100 text-red-700'
              }`}
            >
              Not quite — check the order and try again.
            </motion.div>
          )}

          <div className="flex justify-center gap-4 mb-6">
            {availableLetters.map((letter, index) => (
              <motion.button
                key={index}
                onClick={() => letter && handleLetterClick(letter, index)}
                disabled={!letter}
                className={`w-20 h-20 rounded-2xl text-4xl font-bold shadow-lg ${
                  letter
                    ? darkMode
                      ? 'bg-gray-700 hover:bg-gray-600 text-white'
                      : 'bg-white hover:bg-gray-50 text-gray-800'
                    : 'opacity-0'
                } transition-colors`}
                whileHover={animationsEnabled && letter ? { scale: 1.05 } : {}}
                whileTap={animationsEnabled && letter ? { scale: 0.95 } : {}}
              >
                {letter}
              </motion.button>
            ))}
          </div>

          <div className="flex justify-center gap-4">
            <motion.button
              onClick={handleReset}
              className={`px-6 py-3 rounded-full font-bold ${
                darkMode
                  ? 'bg-gray-700 hover:bg-gray-600 text-white'
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
              } flex items-center gap-2 shadow-lg transition-colors`}
              whileHover={animationsEnabled ? { scale: 1.05 } : {}}
              whileTap={animationsEnabled ? { scale: 0.95 } : {}}
            >
              <RotateCcw size={20} />
              Reset
            </motion.button>
            <motion.button
              onClick={handleNext}
              disabled={!isComplete}
              className={`px-6 py-3 rounded-full font-bold flex items-center gap-2 shadow-lg transition-colors ${
                isComplete
                  ? darkMode
                    ? 'bg-blue-600 hover:bg-blue-500 text-white'
                    : 'bg-blue-500 hover:bg-blue-400 text-white'
                  : 'bg-gray-400 text-gray-200 cursor-not-allowed'
              }`}
              whileHover={animationsEnabled && isComplete ? { scale: 1.05 } : {}}
              whileTap={animationsEnabled && isComplete ? { scale: 0.95 } : {}}
            >
              Next
              <ChevronRight size={20} />
            </motion.button>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default WordBuilderPage;
