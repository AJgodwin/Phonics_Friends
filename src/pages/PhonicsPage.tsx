import { Component } from 'react';
import { motion } from 'framer-motion';
import { SettingsContext } from '../contexts/SettingsContext';
import { alphabetData } from '../data/alphabetData';
import LetterCard from '../components/LetterCard';

interface PhonicsPageProps {
  onLetterComplete?: (letter: string) => void;
}

class PhonicsPage extends Component<PhonicsPageProps> {
  // Declare context type for accessing SettingsContext
  static contextType = SettingsContext;
  declare context: React.ContextType<typeof SettingsContext>;

  render() {
    const { onLetterComplete } = this.props;
    const { animationsEnabled, darkMode } = this.context || { animationsEnabled: true, darkMode: false };

    return (
      <div className={`min-h-screen pb-40 pt-8 px-4 ${
        darkMode
          ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'
          : 'bg-gradient-to-br from-blue-50 via-pink-50 to-purple-50'
      }`}>
        <motion.div
          initial={animationsEnabled ? { opacity: 0, y: -20 } : {}}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto"
        >
          <h1 className={`text-4xl md:text-5xl font-bold text-center mb-8 ${
            darkMode ? 'text-white' : 'text-gray-800'
          }`}>
            Learn the Alphabet
          </h1>

          <p className={`text-center text-lg mb-8 ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Tap the blue sound button on each card to hear the letter.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {alphabetData.map((letter, index) => (
              <motion.div
                key={letter.letter}
                initial={animationsEnabled ? { opacity: 0, scale: 0.8 } : {}}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: animationsEnabled ? index * 0.03 : 0 }}
              >
                <LetterCard
                  letterData={letter}
                  onComplete={() => onLetterComplete?.(letter.letter)}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }
}

export default PhonicsPage;
