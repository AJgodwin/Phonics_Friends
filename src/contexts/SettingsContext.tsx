import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface SettingsContextType {
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  animationsEnabled: boolean;
  setAnimationsEnabled: (enabled: boolean) => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
  darkMode: boolean;
  setDarkMode: (enabled: boolean) => void;
}

export const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [highContrast, setHighContrast] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('phonics-settings');
    if (saved) {
      const settings = JSON.parse(saved);
      setSoundEnabled(settings.soundEnabled ?? true);
      setAnimationsEnabled(settings.animationsEnabled ?? true);
      setHighContrast(settings.highContrast ?? false);
      setDarkMode(settings.darkMode ?? false);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('phonics-settings', JSON.stringify({
      soundEnabled,
      animationsEnabled,
      highContrast,
      darkMode
    }));
  }, [soundEnabled, animationsEnabled, highContrast, darkMode]);

  return (
    <SettingsContext.Provider value={{
      soundEnabled,
      setSoundEnabled,
      animationsEnabled,
      setAnimationsEnabled,
      highContrast,
      setHighContrast,
      darkMode,
      setDarkMode
    }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within SettingsProvider');
  }
  return context;
};
