import { motion } from 'framer-motion';
import { BookOpen, Sparkles } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import { speak } from '../utils/speech';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const HomePage = ({ onNavigate }: HomePageProps) => {
  const { animationsEnabled, soundEnabled, highContrast, darkMode } = useSettings();

  const handleGetStarted = () => {
    if (soundEnabled) {
      speak("Let's learn together!");
    }
    onNavigate('phonics');
  };

  return (
    <div className={`min-h-screen pb-24 flex items-center justify-center ${
      darkMode
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'
        : 'bg-gradient-to-br from-blue-50 via-pink-50 to-purple-50'
    }`}>
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={animationsEnabled ? { opacity: 0, y: 20 } : {}}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            animate={animationsEnabled ? {
              rotate: [0, 5, -5, 0],
              scale: [1, 1.1, 1],
            } : {}}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3,
            }}
            className="mb-8 flex justify-center"
          >
            <div className={`p-8 rounded-full ${
              darkMode ? 'bg-blue-600' : 'bg-gradient-to-br from-yellow-200 to-orange-200'
            } shadow-xl`}>
              <BookOpen size={80} className={darkMode ? 'text-white' : 'text-orange-600'} />
            </div>
          </motion.div>

          <h1 className={`text-5xl md:text-7xl font-bold mb-6 ${
            darkMode ? 'text-white' : 'text-gray-800'
          }`}>
            Phonics Friends
          </h1>

          <p className={`text-xl md:text-2xl mb-12 ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          } font-medium`}>
            Learn letters and sounds in a fun, gentle way
          </p>

          <motion.button
            onClick={handleGetStarted}
            className={`px-12 py-6 rounded-full text-2xl font-bold ${
              highContrast
                ? darkMode
                  ? 'bg-white text-black border-4 border-white'
                  : 'bg-black text-white border-4 border-black'
                : darkMode
                ? 'bg-blue-600 text-white hover:bg-blue-500'
                : 'bg-gradient-to-r from-blue-400 to-purple-400 text-white hover:from-blue-500 hover:to-purple-500'
            } shadow-2xl transition-all`}
            whileHover={animationsEnabled ? { scale: 1.05 } : {}}
            whileTap={animationsEnabled ? { scale: 0.95 } : {}}
          >
            <span className="flex items-center gap-3">
              <Sparkles size={28} />
              Let's Start!
            </span>
          </motion.button>

          <motion.div
            className="mt-12 flex justify-center gap-4 flex-wrap"
            initial={animationsEnabled ? { opacity: 0 } : {}}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {['🎨', '🎵', '⭐', '🌈', '🦋', '🌸'].map((emoji, index) => (
              <motion.span
                key={index}
                className="text-4xl"
                animate={animationsEnabled ? {
                  y: [0, -10, 0],
                } : {}}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
              >
                {emoji}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default HomePage;
