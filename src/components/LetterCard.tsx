import { motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
// import { speakLetterWithExample, speakPhonicForLetter } from '../utils/speech';
import { LetterData } from '../data/alphabetData';

interface LetterCardProps {
  letterData: LetterData;
  onComplete?: () => void;
}

const LetterCard = ({ letterData, onComplete }: LetterCardProps) => {
  const { animationsEnabled, soundEnabled, highContrast, darkMode } = useSettings();

  const handleLetterClick = () => {
    if (soundEnabled) {
      const audio = new Audio(`/src/assets/audio/${letterData.letter.toLowerCase()}.mp3`);
      audio.play();
    }
    if (onComplete) {
      onComplete();
    }
  };

  // Remove phonic button and handler

  return (
    <motion.div
      className={`relative p-6 rounded-3xl cursor-pointer ${
        highContrast
          ? darkMode
            ? 'bg-gray-800 border-4 border-white'
            : 'bg-white border-4 border-black'
          : darkMode
          ? 'bg-gray-700 shadow-xl'
          : `${letterData.color} shadow-lg hover:shadow-2xl`
      } transition-shadow`}
      onClick={handleLetterClick}
      whileHover={animationsEnabled ? { scale: 1.05 } : {}}
      whileTap={animationsEnabled ? { scale: 0.95 } : {}}
    >
      <motion.div
        animate={animationsEnabled ? {
          y: [0, -5, 0],
        } : {}}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 1,
        }}
        className="text-center"
      >
        <div className={`text-7xl font-bold mb-2 ${
          darkMode ? 'text-white' : 'text-gray-800'
        }`}>
          {letterData.letter}
        </div>

        <div className="text-5xl mb-3">
          {letterData.emoji}
        </div>

        <div className={`text-lg font-medium mb-2 ${
          darkMode ? 'text-gray-300' : 'text-gray-700'
        }`}>
          {letterData.exampleWord}
        </div>

        <motion.button
          onClick={handleLetterClick}
          className={`mt-2 px-4 py-2 rounded-full ${
            highContrast
              ? darkMode
                ? 'bg-blue-600 text-white border-2 border-white'
                : 'bg-blue-600 text-white border-2 border-blue-800'
              : darkMode
              ? 'bg-blue-600 hover:bg-blue-500 text-white'
              : 'bg-blue-400 hover:bg-blue-500 text-white'
          } flex items-center gap-2 mx-auto transition-colors`}
          whileHover={animationsEnabled ? { scale: 1.1 } : {}}
          whileTap={animationsEnabled ? { scale: 0.9 } : {}}
        >
          <Volume2 size={18} />
          <span className="font-medium">{letterData.letter}</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default LetterCard;
