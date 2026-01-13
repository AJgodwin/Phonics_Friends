export interface LetterData {
  letter: string;
  phonicSound: string;
  exampleWord: string;
  emoji: string;
  color: string;
}

export const alphabetData: LetterData[] = [
  { letter: 'A', phonicSound: 'a', exampleWord: 'apple', emoji: '🍎', color: 'bg-red-100' },
  { letter: 'B', phonicSound: 'b', exampleWord: 'ball', emoji: '⚽', color: 'bg-blue-100' },
  { letter: 'C', phonicSound: 'c', exampleWord: 'cat', emoji: '🐱', color: 'bg-yellow-100' },
  { letter: 'D', phonicSound: 'd', exampleWord: 'dog', emoji: '🐕', color: 'bg-orange-100' },
  { letter: 'E', phonicSound: 'e', exampleWord: 'elephant', emoji: '🐘', color: 'bg-pink-100' },
  { letter: 'F', phonicSound: 'f', exampleWord: 'flower', emoji: '🌸', color: 'bg-cyan-100' },
  { letter: 'G', phonicSound: 'g', exampleWord: 'goat', emoji: '🐐', color: 'bg-green-100' },
  { letter: 'H', phonicSound: 'h', exampleWord: 'hat', emoji: '🎩', color: 'bg-rose-100' },
  { letter: 'I', phonicSound: 'i', exampleWord: 'igloo', emoji: '🏠', color: 'bg-sky-100' },
  { letter: 'J', phonicSound: 'j', exampleWord: 'jump', emoji: '🦘', color: 'bg-lime-100' },
  { letter: 'K', phonicSound: 'k', exampleWord: 'kite', emoji: '🪁', color: 'bg-amber-100' },
  { letter: 'L', phonicSound: 'l', exampleWord: 'lion', emoji: '🦁', color: 'bg-yellow-100' },
  { letter: 'M', phonicSound: 'm', exampleWord: 'moon', emoji: '🌙', color: 'bg-slate-100' },
  { letter: 'N', phonicSound: 'n', exampleWord: 'nose', emoji: '👃', color: 'bg-orange-100' },
  { letter: 'O', phonicSound: 'o', exampleWord: 'orange', emoji: '🍊', color: 'bg-orange-100' },
  { letter: 'P', phonicSound: 'p', exampleWord: 'pig', emoji: '🐷', color: 'bg-pink-100' },
  { letter: 'Q', phonicSound: 'kw', exampleWord: 'queen', emoji: '👸', color: 'bg-purple-100' },
  { letter: 'R', phonicSound: 'r', exampleWord: 'rabbit', emoji: '🐰', color: 'bg-gray-100' },
  { letter: 'S', phonicSound: 's', exampleWord: 'sun', emoji: '☀️', color: 'bg-yellow-100' },
  { letter: 'T', phonicSound: 't', exampleWord: 'tree', emoji: '🌳', color: 'bg-green-100' },
  { letter: 'U', phonicSound: 'u', exampleWord: 'umbrella', emoji: '☂️', color: 'bg-blue-100' },
  { letter: 'V', phonicSound: 'v', exampleWord: 'van', emoji: '🚐', color: 'bg-teal-100' },
  { letter: 'W', phonicSound: 'w', exampleWord: 'water', emoji: '💧', color: 'bg-cyan-100' },
  { letter: 'X', phonicSound: 'ks', exampleWord: 'box', emoji: '📦', color: 'bg-amber-100' },
  { letter: 'Y', phonicSound: 'y', exampleWord: 'yellow', emoji: '💛', color: 'bg-yellow-100' },
  { letter: 'Z', phonicSound: 'z', exampleWord: 'zebra', emoji: '🦓', color: 'bg-slate-100' },
];

export const simpleWords = [
  { word: 'cat', letters: ['C', 'A', 'T'], emoji: '🐱' },
  { word: 'dog', letters: ['D', 'O', 'G'], emoji: '🐕' },
  { word: 'sun', letters: ['S', 'U', 'N'], emoji: '☀️' },
  { word: 'cup', letters: ['C', 'U', 'P'], emoji: '☕' },
  { word: 'bag', letters: ['B', 'A', 'G'], emoji: '👜' },
  { word: 'hat', letters: ['H', 'A', 'T'], emoji: '🎩' },
  { word: 'pen', letters: ['P', 'E', 'N'], emoji: '🖊️' },
  { word: 'bed', letters: ['B', 'E', 'D'], emoji: '🛏️' },
];
