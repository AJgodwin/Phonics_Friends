import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Square } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import { alphabetData } from '../data/alphabetData';

// Preload all song files via Vite so they resolve to real URLs at runtime
const songFiles = import.meta.glob('../assets/songs/*-song.mp3', {
  eager: true,
  as: 'url',
}) as Record<string, string>;

const SingAlongPage = () => {
  const { animationsEnabled, darkMode, highContrast, soundEnabled } = useSettings();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentLetter, setCurrentLetter] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const stopCurrentAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setIsPlaying(false);
    setCurrentLetter(null);
  };

  // Stop any song that is playing if the global sound is turned off
  useEffect(() => {
    if (!soundEnabled) {
      stopCurrentAudio();
    }
  }, [soundEnabled]);

  const handlePlaySong = (letter: string) => {
    if (!soundEnabled) return;

    // If clicking the same letter while playing, stop it
    if (isPlaying && currentLetter === letter) {
      stopCurrentAudio();
      return;
    }

    stopCurrentAudio();

    const upper = letter.toUpperCase();
    // Song files are named like '../assets/songs/A-song.mp3'
    const key = `../assets/songs/${upper}-song.mp3`;
    const url = songFiles[key];

    console.log('Playing song for letter', upper, key, url);
    if (!url) {
      console.warn(`No song file found for key ${key}`);
      return;
    }
    const audio = new Audio(url);
    audioRef.current = audio;
    setCurrentLetter(letter);

    audio.onended = () => {
      setIsPlaying(false);
      setCurrentLetter(null);
      audioRef.current = null;
    };

    audio.play().then(() => {
      setIsPlaying(true);
    }).catch(() => {
      setIsPlaying(false);
      setCurrentLetter(null);
    });
  };

  return (
    <div className={`min-h-screen pb-40 pt-8 px-4 ${
      darkMode
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'
        : 'bg-gradient-to-br from-blue-50 via-pink-50 to-purple-50'
    }`}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h1 className={`text-4xl md:text-5xl font-bold mb-3 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Sing Along ABC
          </h1>
          <p className={`${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Tap a letter to sing along with its song.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {alphabetData.map((item) => {
            const active = currentLetter === item.letter && isPlaying;
            const cardBase = highContrast
              ? darkMode
                ? 'bg-gray-800 border-4 border-white'
                : 'bg-white border-4 border-black'
              : darkMode
              ? 'bg-gray-800 shadow-xl'
              : `${item.color} shadow-md hover:shadow-xl`;

            return (
              <motion.button
                key={item.letter}
                onClick={() => handlePlaySong(item.letter)}
                className={`relative p-4 rounded-3xl flex flex-col items-center justify-between ${cardBase}`}
                whileHover={animationsEnabled ? { scale: 1.04 } : {}}
                whileTap={animationsEnabled ? { scale: 0.96 } : {}}
              >
                <div className="flex flex-col items-center mb-3">
                  <div className={`text-5xl font-extrabold mb-1 ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {item.letter}
                  </div>
                  <div className="text-3xl mb-1">
                    {item.emoji}
                  </div>
                  <div className={`text-sm font-medium ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {item.exampleWord}
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-1">
                  <div className={`flex items-center justify-center w-9 h-9 rounded-full ${
                    active
                      ? 'bg-red-500 text-white'
                      : 'bg-blue-500 text-white'
                  }`}>
                    {active ? <Square size={18} /> : <Play size={18} />}
                  </div>
                  <span className={`text-sm font-semibold ${
                    darkMode ? 'text-gray-100' : 'text-gray-800'
                  }`}>
                    {active ? 'Stop song' : 'Play song'}
                  </span>
                </div>

              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SingAlongPage;
