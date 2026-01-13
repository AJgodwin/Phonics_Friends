import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ProgressContextType {
  lettersLearned: string[];
  wordsCompleted: string[];
  lettersTraced: string[];
  totalStars: number;
  addLetterLearned: (letter: string) => void;
  addWordCompleted: (word: string) => void;
  addLetterTraced: (letter: string) => void;
  isLoading: boolean;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider = ({ children }: { children: ReactNode }) => {
  const [lettersLearned, setLettersLearned] = useState<string[]>([]);
  const [wordsCompleted, setWordsCompleted] = useState<string[]>([]);
  const [lettersTraced, setLettersTraced] = useState<string[]>([]);
  const [totalStars, setTotalStars] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    try {
      const saved = localStorage.getItem('phonics-progress');
      if (saved) {
        const p = JSON.parse(saved);
        setLettersLearned(p.lettersLearned || []);
        setWordsCompleted(p.wordsCompleted || []);
        setLettersTraced(p.lettersTraced || []);
        setTotalStars(p.totalStars || 0);
      }
    } catch (error) {
      console.error('Error loading progress from localStorage:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveProgress = async (updates: Partial<{
    letters_learned: string[];
    words_completed: string[];
    letters_traced: string[];
    total_stars: number;
  }>) => {
    try {
      const local = {
        lettersLearned: updates.letters_learned ?? lettersLearned,
        wordsCompleted: updates.words_completed ?? wordsCompleted,
        lettersTraced: updates.letters_traced ?? lettersTraced,
        totalStars: updates.total_stars ?? totalStars,
      };
      localStorage.setItem('phonics-progress', JSON.stringify(local));
    } catch (error) {
      console.error('Error saving progress to localStorage:', error);
    }
  };

  const addLetterLearned = (letter: string) => {
    if (!lettersLearned.includes(letter)) {
      const updated = [...lettersLearned, letter];
      setLettersLearned(updated);
      const newStars = totalStars + 1;
      setTotalStars(newStars);
      saveProgress({ letters_learned: updated, total_stars: newStars });
    }
  };

  const addWordCompleted = (word: string) => {
    if (!wordsCompleted.includes(word)) {
      const updated = [...wordsCompleted, word];
      setWordsCompleted(updated);
      const newStars = totalStars + 2;
      setTotalStars(newStars);
      saveProgress({ words_completed: updated, total_stars: newStars });
    }
  };

  const addLetterTraced = (letter: string) => {
    if (!lettersTraced.includes(letter)) {
      const updated = [...lettersTraced, letter];
      setLettersTraced(updated);
      const newStars = totalStars + 1;
      setTotalStars(newStars);
      saveProgress({ letters_traced: updated, total_stars: newStars });
    }
  };

  return (
    <ProgressContext.Provider
      value={{
        lettersLearned,
        wordsCompleted,
        lettersTraced,
        totalStars,
        addLetterLearned,
        addWordCompleted,
        addLetterTraced,
        isLoading,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within ProgressProvider');
  }
  return context;
};
