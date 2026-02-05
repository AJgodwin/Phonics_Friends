import { useState, useEffect } from 'react';
import { SettingsProvider } from './contexts/SettingsContext';
import { ProgressProvider, useProgress } from './contexts/ProgressContext';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import PhonicsPage from './pages/PhonicsPage';
import TracingPage from './pages/TracingPage';
import WordBuilderPage from './pages/WordBuilderPage';
import ProgressPage from './pages/ProgressPage';
import SettingsPage from './pages/SettingsPage';
import SingAlongPage from './pages/SingAlongPage';
import GoalPlanPage from './pages/GoalPlanPage';
import ErrorBoundary from './components/ErrorBoundary';
import { warmupSpeech } from './utils/speech';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const {
    lettersLearned,
    wordsCompleted,
    lettersTraced,
    totalStars,
    addLetterLearned,
    addWordCompleted,
    addLetterTraced,
  } = useProgress();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'phonics':
        return <PhonicsPage onLetterComplete={addLetterLearned} />;
      case 'sing':
        return <SingAlongPage />;
      case 'tracing':
        return <TracingPage onLetterComplete={addLetterTraced} />;
      case 'builder':
        return <WordBuilderPage onWordComplete={addWordCompleted} />;
      case 'progress':
        return (
          <ProgressPage
            progress={{
              lettersLearned: lettersLearned.length,
              wordsCompleted: wordsCompleted.length,
              lettersTraced: lettersTraced.length,
              totalStars,
            }}
          />
        );
      case 'settings':
        return <SettingsPage />;
      case 'plan':
        return <GoalPlanPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <>
      <div className="animated-bg" aria-hidden="true" />
      <ErrorBoundary>
        {renderPage()}
      </ErrorBoundary>
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
    </>
  );
}

function App() {
  // Warm up speech synthesis voices once on app mount so
  // the first spoken feedback is as responsive as possible
  // in the deployed (production) build.
  useEffect(() => {
    warmupSpeech();
  }, []);

  return (
    <SettingsProvider>
      <ProgressProvider>
        <AppContent />
      </ProgressProvider>
    </SettingsProvider>
  );
}

export default App;
