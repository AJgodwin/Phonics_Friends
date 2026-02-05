import { useMemo, useState } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { alphabetData } from '../data/alphabetData';

const masteryLevels = ['Beginner', 'Emerging', 'Confident'] as const;
const practiceActivities = ['Flashcards', 'Tracing', 'Sing-Along', 'Word Builder'] as const;
const practiceFrequencies = ['Daily', '3x/week', '2x/week'] as const;
const sessionTimes = ['Morning', 'Afternoon', 'Evening'] as const;

interface SavedPlan {
  childName: string;
  masteryLevel: string;
  lettersToPractice: string[];
  targetSounds: string;
  preferredActivity: string;
  practiceFrequency: string;
  sessionTime: string;
  rewardPlan: string;
  supportNotes: string;
  savedDate: string;
}

const GoalPlanPage = () => {
  const { darkMode, highContrast } = useSettings();
  const letters = useMemo(() => alphabetData.map((item) => item.letter), []);

  const [childName, setChildName] = useState('');
  const [masteryLevel, setMasteryLevel] = useState<typeof masteryLevels[number]>('Beginner');
  const [lettersToPractice, setLettersToPractice] = useState<string[]>([]);
  const [targetSounds, setTargetSounds] = useState('');
  const [preferredActivity, setPreferredActivity] = useState<typeof practiceActivities[number]>('Flashcards');
  const [practiceFrequency, setPracticeFrequency] = useState<typeof practiceFrequencies[number]>('Daily');
  const [sessionTime, setSessionTime] = useState<typeof sessionTimes[number]>('Morning');
  const [rewardPlan, setRewardPlan] = useState('');
  const [supportNotes, setSupportNotes] = useState('');
  const [currentPlan, setCurrentPlan] = useState<SavedPlan | null>(null);
  const [showForm, setShowForm] = useState(true);

  const toggleLetter = (letter: string) => {
    setLettersToPractice((prev) =>
      prev.includes(letter)
        ? prev.filter((item) => item !== letter)
        : [...prev, letter]
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    
    const plan: SavedPlan = {
      childName,
      masteryLevel,
      lettersToPractice,
      targetSounds,
      preferredActivity,
      practiceFrequency,
      sessionTime,
      rewardPlan,
      supportNotes,
      savedDate: new Date().toLocaleDateString(),
    };
    
    setCurrentPlan(plan);
    setShowForm(false);
  };

  const handleNewPlan = () => {
    // Reset form
    setChildName('');
    setMasteryLevel('Beginner');
    setLettersToPractice([]);
    setTargetSounds('');
    setPreferredActivity('Flashcards');
    setPracticeFrequency('Daily');
    setSessionTime('Morning');
    setRewardPlan('');
    setSupportNotes('');
    setShowForm(true);
  };

  return (
    <div
      className={`min-h-screen pb-40 pt-8 px-4 ${
        darkMode
          ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'
          : 'bg-gradient-to-br from-blue-50 via-pink-50 to-purple-50'
      }`}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1
            className={`text-4xl md:text-5xl font-bold mb-3 ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}
          >
            Goal-Based Letter Mastery Plan
          </h1>
          <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Create a focused practice plan tailored to your child’s learning needs.
          </p>
        </div>
        {/* Show Current Plan */}
        {currentPlan && !showForm && (
          <div
            className={`rounded-3xl p-6 md:p-8 shadow-xl mb-8 ${
              darkMode ? 'bg-gray-800 text-white' : 'bg-white'
            } ${highContrast ? 'border-4 border-green-500' : ''}`}
          >
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-3xl font-bold text-green-600 mb-2">✓ Current Plan</h2>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Saved on {currentPlan.savedDate}
                </p>
              </div>
              <button
                onClick={handleNewPlan}
                className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
              >
                + New Plan
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="font-semibold text-blue-600">Child Name:</p>
                  <p className="text-lg">{currentPlan.childName}</p>
                </div>
                <div>
                  <p className="font-semibold text-blue-600">Mastery Level:</p>
                  <p className="text-lg">{currentPlan.masteryLevel}</p>
                </div>
              </div>

              <div>
                <p className="font-semibold text-blue-600 mb-2">Letters to Practice:</p>
                <div className="flex flex-wrap gap-2">
                  {currentPlan.lettersToPractice.map((letter) => (
                    <span
                      key={letter}
                      className={`px-3 py-1 rounded-lg font-bold ${
                        darkMode ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {letter}
                    </span>
                  ))}
                </div>
              </div>

              {currentPlan.targetSounds && (
                <div>
                  <p className="font-semibold text-blue-600">Target Sounds:</p>
                  <p className="text-lg">{currentPlan.targetSounds}</p>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="font-semibold text-blue-600">Preferred Activity:</p>
                  <p className="text-lg">{currentPlan.preferredActivity}</p>
                </div>
                <div>
                  <p className="font-semibold text-blue-600">Practice Frequency:</p>
                  <p className="text-lg">{currentPlan.practiceFrequency}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="font-semibold text-blue-600">Session Time:</p>
                  <p className="text-lg">{currentPlan.sessionTime}</p>
                </div>
                {currentPlan.rewardPlan && (
                  <div>
                    <p className="font-semibold text-blue-600">Reward Plan:</p>
                    <p className="text-lg">{currentPlan.rewardPlan}</p>
                  </div>
                )}
              </div>

              {currentPlan.supportNotes && (
                <div>
                  <p className="font-semibold text-blue-600">Notes / Support Needed:</p>
                  <p className="text-lg whitespace-pre-wrap">{currentPlan.supportNotes}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Show Form */}
        {showForm && (        <form
          onSubmit={handleSubmit}
          className={`rounded-3xl p-6 md:p-8 shadow-xl space-y-6 ${
            darkMode ? 'bg-gray-800 text-white' : 'bg-white'
          } ${highContrast ? 'border-2 border-black' : ''}`}
        >
          <div className="grid gap-6 md:grid-cols-2">
            <label className="space-y-2">
              <span className="font-semibold">Child Name</span>
              <input
                type="text"
                value={childName}
                onChange={(event) => setChildName(event.target.value)}
                className="w-full rounded-xl border px-4 py-3 text-gray-800"
                placeholder="Enter name"
                required
              />
            </label>

            <label className="space-y-2">
              <span className="font-semibold">Current Mastery Level</span>
              <select
                value={masteryLevel}
                onChange={(event) => setMasteryLevel(event.target.value as typeof masteryLevels[number])}
                className="w-full rounded-xl border px-4 py-3 text-gray-800"
              >
                {masteryLevels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="space-y-3">
            <span className="font-semibold">Letters to Practice This Week</span>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {letters.map((letter) => {
                const checked = lettersToPractice.includes(letter);
                return (
                  <label
                    key={letter}
                    className={`flex items-center justify-center rounded-xl border-2 py-2 text-lg font-bold cursor-pointer transition-colors ${
                      checked
                        ? darkMode
                          ? 'bg-blue-600 text-white border-blue-400'
                          : 'bg-blue-100 text-blue-700 border-blue-300'
                        : darkMode
                        ? 'bg-gray-700 text-gray-200 border-gray-600'
                        : 'bg-white text-gray-700 border-gray-200'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleLetter(letter)}
                      className="sr-only"
                    />
                    {letter}
                  </label>
                );
              })}
            </div>
          </div>

          <label className="space-y-2 block">
            <span className="font-semibold">Target Sounds to Reinforce</span>
            <input
              type="text"
              value={targetSounds}
              onChange={(event) => setTargetSounds(event.target.value)}
              className="w-full rounded-xl border px-4 py-3 text-gray-800"
              placeholder="e.g., /b/, /m/, short a"
            />
          </label>

          <div className="grid gap-6 md:grid-cols-2">
            <label className="space-y-2">
              <span className="font-semibold">Preferred Practice Activity</span>
              <select
                value={preferredActivity}
                onChange={(event) => setPreferredActivity(event.target.value as typeof practiceActivities[number])}
                className="w-full rounded-xl border px-4 py-3 text-gray-800"
              >
                {practiceActivities.map((activity) => (
                  <option key={activity} value={activity}>
                    {activity}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-2">
              <span className="font-semibold">Practice Frequency</span>
              <select
                value={practiceFrequency}
                onChange={(event) => setPracticeFrequency(event.target.value as typeof practiceFrequencies[number])}
                className="w-full rounded-xl border px-4 py-3 text-gray-800"
              >
                {practiceFrequencies.map((frequency) => (
                  <option key={frequency} value={frequency}>
                    {frequency}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <label className="space-y-2">
              <span className="font-semibold">Session Time</span>
              <select
                value={sessionTime}
                onChange={(event) => setSessionTime(event.target.value as typeof sessionTimes[number])}
                className="w-full rounded-xl border px-4 py-3 text-gray-800"
              >
                {sessionTimes.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-2">
              <span className="font-semibold">Reward Plan</span>
              <input
                type="text"
                value={rewardPlan}
                onChange={(event) => setRewardPlan(event.target.value)}
                className="w-full rounded-xl border px-4 py-3 text-gray-800"
                placeholder="e.g., stickers, extra story time"
              />
            </label>
          </div>

          <label className="space-y-2 block">
            <span className="font-semibold">Notes / Support Needed</span>
            <textarea
              value={supportNotes}
              onChange={(event) => setSupportNotes(event.target.value)}
              className="w-full rounded-xl border px-4 py-3 text-gray-800 min-h-[120px]"
              placeholder="Share helpful cues or supports."
            />
          </label>

          <div className="flex flex-col md:flex-row items-center gap-4">
            <button
              type="submit"
              className="w-full md:w-auto px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
            >
              Save Plan
            </button>
          </div>
        </form>
        )}
      </div>
    </div>
  );
};

export default GoalPlanPage;
