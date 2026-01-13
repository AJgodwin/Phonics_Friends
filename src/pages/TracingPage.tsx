import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import { alphabetData } from '../data/alphabetData';
import TracingCanvas from '../components/TracingCanvas';

interface TracingPageProps {
  onLetterComplete?: (letter: string) => void;
}

const TracingPage = ({ onLetterComplete }: TracingPageProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { animationsEnabled, darkMode } = useSettings();

  const currentLetter = alphabetData[currentIndex];

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : alphabetData.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < alphabetData.length - 1 ? prev + 1 : 0));
  };

  const handleComplete = () => {
    if (onLetterComplete) {
      onLetterComplete(currentLetter.letter);
    }
  };

  return (
    <div className={`min-h-screen pb-40 pt-8 px-4 ${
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
          Trace the Letter
        </h1>

        <p className={`text-center text-lg mb-8 ${
          darkMode ? 'text-gray-300' : 'text-gray-600'
        }`}>
          Use your finger or mouse to trace the letter
        </p>

        <div className={`p-8 rounded-3xl mb-6 ${
          darkMode ? 'bg-gray-800' : 'bg-white'
        } shadow-xl`}>
          <div className="text-center mb-6">
            <div className={`text-8xl font-bold mb-2 ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}>
              {currentLetter.letter}
            </div>
            <div className="text-5xl mb-2">{currentLetter.emoji}</div>
            <div className={`text-2xl font-medium ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              {currentLetter.exampleWord}
            </div>
          </div>

          <TracingCanvas
            letter={currentLetter.letter}
            onComplete={handleComplete}
          />
        </div>

        <div className="flex justify-between items-center">
          <motion.button
            onClick={handlePrevious}
            className={`px-6 py-4 rounded-full font-bold ${
              darkMode
                ? 'bg-gray-700 hover:bg-gray-600 text-white'
                : 'bg-white hover:bg-gray-50 text-gray-800'
            } shadow-lg flex items-center gap-2 transition-colors`}
            whileHover={animationsEnabled ? { scale: 1.05 } : {}}
            whileTap={animationsEnabled ? { scale: 0.95 } : {}}
          >
            <ChevronLeft size={24} />
            Previous
          </motion.button>

          <div className={`text-lg font-medium ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {currentIndex + 1} / {alphabetData.length}
          </div>

          <motion.button
            onClick={handleNext}
            className={`px-6 py-4 rounded-full font-bold ${
              darkMode
                ? 'bg-blue-600 hover:bg-blue-500 text-white'
                : 'bg-blue-400 hover:bg-blue-500 text-white'
            } shadow-lg flex items-center gap-2 transition-colors`}
            whileHover={animationsEnabled ? { scale: 1.05 } : {}}
            whileTap={animationsEnabled ? { scale: 0.95 } : {}}
          >
            Next
            <ChevronRight size={24} />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default TracingPage;
