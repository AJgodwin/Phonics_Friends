import { motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import { LetterData } from '../data/alphabetData';

// Preload all per-letter audio files so Vite gives us real URLs
const letterAudioFiles = import.meta.glob('../assets/audio/*.mp3', {
  eager: true,
  as: 'url',
}) as Record<string, string>;

// Cache Audio instances per letter so we don't recreate and
// re-decode them on every click. This makes playback feel
// much snappier in the deployed build.
const letterAudioCache: Record<string, HTMLAudioElement> = {};

// Kick off loading for all known letter audio files once the
// module is evaluated in the browser. This helps avoid the
// noticeable first-play delay after deploy.
if (typeof window !== 'undefined') {
  Object.entries(letterAudioFiles).forEach(([key, url]) => {
    if (!letterAudioCache[key]) {
      const audio = new Audio(url);
      audio.preload = 'auto';
      audio.load();
      letterAudioCache[key] = audio;
    }
  });
}

interface LetterCardProps {
  letterData: LetterData;
  onComplete?: () => void;
}

const LetterCard = ({ letterData, onComplete }: LetterCardProps) => {
  const { animationsEnabled, soundEnabled, highContrast, darkMode } = useSettings();

  const handleLetterClick = () => {
    if (soundEnabled) {
      const key = `../assets/audio/${letterData.letter.toLowerCase()}.mp3`;
      const url = letterAudioFiles[key];

      if (!url) {
        console.warn(`No audio file found for key ${key}`);
        return;
      }

      console.log('Playing letter audio', key, url);

      // Reuse (and if needed, lazily create) a cached Audio
      // element so playback starts as quickly as possible.
      let audio = letterAudioCache[key];
      if (!audio) {
        audio = new Audio(url);
        audio.preload = 'auto';
        letterAudioCache[key] = audio;
      }

      try {
        audio.currentTime = 0;
      } catch {
        // If reset fails for any reason, still attempt to play.
      }

      audio.play().catch((err) => {
        console.error('Error playing letter audio', err);
      });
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
