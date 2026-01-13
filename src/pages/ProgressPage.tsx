import { motion } from 'framer-motion';
import { Star, Award, Target } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';

interface ProgressData {
  lettersLearned: number;
  wordsCompleted: number;
  lettersTraced: number;
  totalStars: number;
}

interface ProgressPageProps {
  progress: ProgressData;
}

const ProgressPage = ({ progress }: ProgressPageProps) => {
  const { animationsEnabled, darkMode } = useSettings();

  const achievements = [
    {
      title: 'Letters Learned',
      count: progress.lettersLearned,
      total: 26,
      icon: Star,
      color: 'yellow',
    },
    {
      title: 'Words Built',
      count: progress.wordsCompleted,
      total: 8,
      icon: Award,
      color: 'blue',
    },
    {
      title: 'Letters Traced',
      count: progress.lettersTraced,
      total: 26,
      icon: Target,
      color: 'green',
    },
  ];

  return (
    <div className={`min-h-screen pb-24 pt-8 px-4 ${
      darkMode
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'
        : 'bg-gradient-to-br from-blue-50 via-pink-50 to-purple-50'
    }`}>
      <motion.div
        initial={animationsEnabled ? { opacity: 0, y: -20 } : {}}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className={`text-4xl md:text-5xl font-bold text-center mb-4 ${
          darkMode ? 'text-white' : 'text-gray-800'
        }`}>
          Your Progress
        </h1>

        <p className={`text-center text-lg mb-8 ${
          darkMode ? 'text-gray-300' : 'text-gray-600'
        }`}>
          Look at all the amazing things you've learned!
        </p>

        <motion.div
          className={`p-8 rounded-3xl mb-8 ${
            darkMode ? 'bg-gray-800' : 'bg-white'
          } shadow-xl text-center`}
          initial={animationsEnabled ? { scale: 0.9 } : {}}
          animate={{ scale: 1 }}
        >
          <motion.div
            animate={animationsEnabled ? {
              rotate: [0, 10, -10, 0],
            } : {}}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 2,
            }}
          >
            <Star className={`inline ${
              darkMode ? 'text-yellow-400' : 'text-yellow-500'
            }`} size={64} fill="currentColor" />
          </motion.div>
          <h2 className={`text-5xl font-bold mt-4 ${
            darkMode ? 'text-white' : 'text-gray-800'
          }`}>
            {progress.totalStars} Stars
          </h2>
          <p className={`text-xl mt-2 ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            You're doing great!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            const percentage = (achievement.count / achievement.total) * 100;

            return (
              <motion.div
                key={achievement.title}
                className={`p-6 rounded-2xl ${
                  darkMode ? 'bg-gray-800' : 'bg-white'
                } shadow-lg`}
                initial={animationsEnabled ? { opacity: 0, y: 20 } : {}}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: animationsEnabled ? index * 0.1 : 0 }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className={`text-xl font-bold mb-1 ${
                      darkMode ? 'text-white' : 'text-gray-800'
                    }`}>
                      {achievement.title}
                    </h3>
                    <p className={`text-3xl font-bold ${
                      achievement.color === 'yellow'
                        ? darkMode ? 'text-yellow-400' : 'text-yellow-600'
                        : achievement.color === 'blue'
                        ? darkMode ? 'text-blue-400' : 'text-blue-600'
                        : darkMode ? 'text-green-400' : 'text-green-600'
                    }`}>
                      {achievement.count} / {achievement.total}
                    </p>
                  </div>
                  <Icon
                    size={40}
                    className={
                      achievement.color === 'yellow'
                        ? darkMode ? 'text-yellow-400' : 'text-yellow-500'
                        : achievement.color === 'blue'
                        ? darkMode ? 'text-blue-400' : 'text-blue-500'
                        : darkMode ? 'text-green-400' : 'text-green-500'
                    }
                  />
                </div>

                <div className={`h-3 rounded-full overflow-hidden ${
                  darkMode ? 'bg-gray-700' : 'bg-gray-200'
                }`}>
                  <motion.div
                    className={`h-full rounded-full ${
                      achievement.color === 'yellow'
                        ? 'bg-yellow-500'
                        : achievement.color === 'blue'
                        ? 'bg-blue-500'
                        : 'bg-green-500'
                    }`}
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, delay: animationsEnabled ? index * 0.1 : 0 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className={`mt-8 p-6 rounded-2xl ${
            darkMode ? 'bg-gray-800' : 'bg-gradient-to-r from-pink-100 to-purple-100'
          } text-center`}
          initial={animationsEnabled ? { opacity: 0 } : {}}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className={`text-xl font-medium ${
            darkMode ? 'text-gray-200' : 'text-gray-700'
          }`}>
            Keep learning and practicing every day!
          </p>
          <div className="flex justify-center gap-2 mt-4 text-3xl">
            {['🎉', '🌟', '🎨', '📚', '✨'].map((emoji, i) => (
              <motion.span
                key={i}
                animate={animationsEnabled ? {
                  y: [0, -10, 0],
                } : {}}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              >
                {emoji}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ProgressPage;
