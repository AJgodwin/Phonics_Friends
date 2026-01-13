import { motion } from 'framer-motion';
import { Volume2, VolumeX, Sparkles, Moon, Sun, Contrast } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';

const SettingsPage = () => {
  const {
    soundEnabled,
    setSoundEnabled,
    animationsEnabled,
    setAnimationsEnabled,
    highContrast,
    setHighContrast,
    darkMode,
    setDarkMode,
  } = useSettings();

  const toggles = [
    {
      title: 'Sound Effects',
      description: 'Play sounds for letters and words',
      enabled: soundEnabled,
      onToggle: setSoundEnabled,
      iconOn: Volume2,
      iconOff: VolumeX,
    },
    {
      title: 'Animations',
      description: 'Show gentle animations',
      enabled: animationsEnabled,
      onToggle: setAnimationsEnabled,
      iconOn: Sparkles,
      iconOff: Sparkles,
    },
    {
      title: 'High Contrast',
      description: 'Increase contrast for better visibility',
      enabled: highContrast,
      onToggle: setHighContrast,
      iconOn: Contrast,
      iconOff: Contrast,
    },
    {
      title: 'Dark Mode',
      description: 'Use a darker color scheme',
      enabled: darkMode,
      onToggle: setDarkMode,
      iconOn: Moon,
      iconOff: Sun,
    },
  ];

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
          Settings
        </h1>

        <p className={`text-center text-lg mb-8 ${
          darkMode ? 'text-gray-300' : 'text-gray-600'
        }`}>
          Customize your learning experience
        </p>

        <div className="space-y-4">
          {toggles.map((toggle, index) => {
            const IconOn = toggle.iconOn;
            const IconOff = toggle.iconOff;
            const Icon = toggle.enabled ? IconOn : IconOff;

            return (
              <motion.div
                key={toggle.title}
                className={`p-6 rounded-2xl ${
                  darkMode ? 'bg-gray-800' : 'bg-white'
                } shadow-lg`}
                initial={animationsEnabled ? { opacity: 0, x: -20 } : {}}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: animationsEnabled ? index * 0.1 : 0 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-full ${
                      toggle.enabled
                        ? darkMode
                          ? 'bg-blue-600'
                          : 'bg-blue-400'
                        : darkMode
                        ? 'bg-gray-700'
                        : 'bg-gray-200'
                    }`}>
                      <Icon size={24} className={
                        toggle.enabled
                          ? 'text-white'
                          : darkMode
                          ? 'text-gray-400'
                          : 'text-gray-600'
                      } />
                    </div>
                    <div>
                      <h3 className={`text-xl font-bold ${
                        darkMode ? 'text-white' : 'text-gray-800'
                      }`}>
                        {toggle.title}
                      </h3>
                      <p className={`text-sm ${
                        darkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {toggle.description}
                      </p>
                    </div>
                  </div>

                  <motion.button
                    onClick={() => toggle.onToggle(!toggle.enabled)}
                    className={`relative w-16 h-8 rounded-full transition-colors ${
                      toggle.enabled
                        ? darkMode
                          ? 'bg-blue-600'
                          : 'bg-blue-400'
                        : darkMode
                        ? 'bg-gray-700'
                        : 'bg-gray-300'
                    }`}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      className={`absolute top-1 w-6 h-6 rounded-full ${
                        toggle.enabled ? 'bg-white' : darkMode ? 'bg-gray-500' : 'bg-gray-400'
                      } shadow-md`}
                      animate={{
                        x: toggle.enabled ? 32 : 4,
                      }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className={`mt-8 p-6 rounded-2xl ${
            darkMode ? 'bg-gray-800' : 'bg-gradient-to-r from-green-100 to-blue-100'
          } text-center`}
          initial={animationsEnabled ? { opacity: 0, scale: 0.9 } : {}}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className={`text-xl font-bold mb-2 ${
            darkMode ? 'text-white' : 'text-gray-800'
          }`}>
            Accessibility First
          </h3>
          <p className={`${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            These settings help make learning comfortable for everyone. Change them anytime!
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SettingsPage;
