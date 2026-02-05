import { Home, BookOpen, Music, Pencil, Puzzle, Star, Settings, ClipboardList } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSettings } from '../contexts/SettingsContext';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Navigation = ({ currentPage, onNavigate }: NavigationProps) => {
  const { animationsEnabled, highContrast, darkMode } = useSettings();

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'phonics', icon: BookOpen, label: 'Learn' },
    { id: 'sing', icon: Music, label: 'Sing' },
    { id: 'tracing', icon: Pencil, label: 'Trace' },
    { id: 'builder', icon: Puzzle, label: 'Build' },
    { id: 'plan', icon: ClipboardList, label: 'Plan' },
    { id: 'progress', icon: Star, label: 'Progress' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  const buttonClass = `flex flex-col items-center justify-center p-4 rounded-2xl transition-all ${
    highContrast
      ? darkMode
        ? 'bg-gray-800 border-2 border-white'
        : 'bg-white border-2 border-black'
      : darkMode
      ? 'bg-gray-700 hover:bg-gray-600'
      : 'bg-white hover:bg-gray-50 shadow-md hover:shadow-lg'
  }`;

  return (
    <nav className={`fixed bottom-0 left-0 right-0 ${
      darkMode ? 'bg-gray-900' : 'bg-gradient-to-t from-blue-50 to-white'
    } border-t ${darkMode ? 'border-gray-700' : 'border-blue-100'} p-4 z-50`}>
      <div className="max-w-6xl mx-auto flex justify-around items-center gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;

          return (
            <motion.button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={buttonClass}
              whileHover={animationsEnabled ? { scale: 1.05 } : {}}
              whileTap={animationsEnabled ? { scale: 0.95 } : {}}
              style={{
                backgroundColor: isActive
                  ? darkMode
                    ? '#3b82f6'
                    : '#93c5fd'
                  : undefined,
              }}
            >
              <Icon
                size={28}
                className={isActive
                  ? darkMode
                    ? 'text-white'
                    : 'text-blue-700'
                  : darkMode
                  ? 'text-gray-300'
                  : 'text-gray-600'
                }
              />
              <span className={`text-xs mt-1 font-medium ${
                isActive
                  ? darkMode
                    ? 'text-white'
                    : 'text-blue-700'
                  : darkMode
                  ? 'text-gray-300'
                  : 'text-gray-600'
              }`}>
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;
