type SpeakOptions = {
  rate?: number;
  pitch?: number;
  volume?: number;
  lang?: string;
};

let preferredVoice: SpeechSynthesisVoice | null = null;

const selectPreferredVoice = (voices: SpeechSynthesisVoice[]) => {
  // Priority list of clear English voices across platforms
  const preferredNames = [
    'Google US English',
    'Microsoft Zira',
    'Microsoft Mark',
    'Microsoft David',
    'Microsoft Ava',
    'Microsoft Aria',
  ];

  // Prefer en-US, then any English
  const candidates = voices
    .filter(v => v.lang?.toLowerCase().startsWith('en'))
    .sort((a, b) => {
      const aScore = (a.lang?.toLowerCase() === 'en-us' ? 2 : 1) + (preferredNames.some(n => a.name.includes(n)) ? 3 : 0);
      const bScore = (b.lang?.toLowerCase() === 'en-us' ? 2 : 1) + (preferredNames.some(n => b.name.includes(n)) ? 3 : 0);
      return bScore - aScore;
    });

  return candidates[0] ?? voices[0] ?? null;
};

const ensureVoiceReady = (): Promise<SpeechSynthesisVoice | null> => {
  return new Promise(resolve => {
    if (!('speechSynthesis' in window)) {
      resolve(null);
      return;
    }
    const tryGet = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length) {
        preferredVoice = selectPreferredVoice(voices);
        resolve(preferredVoice);
        return true;
      }
      return false;
    };
    if (tryGet()) return;
    const handler = () => {
      tryGet();
      window.speechSynthesis.removeEventListener('voiceschanged', handler);
      resolve(preferredVoice);
    };
    window.speechSynthesis.addEventListener('voiceschanged', handler);
  });
};

// Hint the browser to prepare voices early so the first
// time we speak in production there is no long delay.
export const warmupSpeech = () => {
  if (typeof window === 'undefined') return;
  if (!('speechSynthesis' in window)) return;
  try {
    void ensureVoiceReady();
  } catch {
    // If anything goes wrong, just skip warmup.
  }
};

export const speak = (text: string, options: SpeakOptions = {}) => {
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {}

  // Try to get voices synchronously; do not block speaking
  try {
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length) {
      preferredVoice = preferredVoice ?? selectPreferredVoice(voices);
    } else {
      // Prepare for future calls when voices become available
      ensureVoiceReady().catch(() => {});
    }
  } catch {}

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = options.rate ?? 0.9;
  utterance.pitch = options.pitch ?? 1.05;
  utterance.volume = options.volume ?? 1;
  utterance.lang = options.lang ?? 'en-US';
  if (preferredVoice) utterance.voice = preferredVoice;

  window.speechSynthesis.speak(utterance);
};

export const speakLetter = (letter: string) => {
  // Say clear English letter names explicitly
  const names: Record<string, string> = {
    A: 'ay', B: 'bee', C: 'see', D: 'dee', E: 'ee', F: 'eff',
    G: 'gee', H: 'aitch', I: 'eye', J: 'jay', K: 'kay', L: 'el',
    M: 'em', N: 'en', O: 'oh', P: 'pee', Q: 'cue', R: 'ar',
    S: 'ess', T: 'tee', U: 'you', V: 'vee', W: 'double you',
    X: 'eks', Y: 'why', Z: 'zee'
  };
  const name = names[letter.toUpperCase()] || letter;
  speak(name, { rate: 0.85, pitch: 1.0, lang: 'en-US' });
};

const letterName = (letter: string) => {
  const names: Record<string, string> = {
    A: 'ay', B: 'bee', C: 'see', D: 'dee', E: 'ee', F: 'eff',
    G: 'gee', H: 'aitch', I: 'eye', J: 'jay', K: 'kay', L: 'el',
    M: 'em', N: 'en', O: 'oh', P: 'pee', Q: 'cue', R: 'ar',
    S: 'ess', T: 'tee', U: 'you', V: 'vee', W: 'double you',
    X: 'eks', Y: 'why', Z: 'zee'
  };
  return names[letter.toUpperCase()] || letter;
};

export const speakLetterWithExample = (letter: string, exampleWord?: string) => {
  // Speak letter name, then the phrase "like <example>"
  const name = letterName(letter);
  const phrase = exampleWord ? `like ${exampleWord}` : undefined;
  // Cancel anything queued and speak sequentially
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch {}
  }
  speak(name, { rate: 0.8, pitch: 1.0, lang: 'en-US' });
  if (phrase) {
    // Small delay to make the sequence natural
    setTimeout(() => speak(phrase, { rate: 0.9, pitch: 1.0, lang: 'en-US' }), 400);
  }
};

const normalizePhonic = (sound: string, letter?: string): string => {
  const s = sound.toLowerCase().trim();
  // Map to speakable approximations that avoid letter-name reading
  const map: Record<string, string> = {
    // short vowels
    a: 'ah',
    e: 'eh',
    i: 'ih',
    o: 'aw',
    u: 'uh',
    // common consonants
    b: 'buh',
    c: 'k',
    d: 'duh',
    f: 'fff',
    g: 'guh',
    h: 'huh',
    j: 'juh',
    k: 'k',
    l: 'lll',
    m: 'mmm',
    n: 'nnn',
    p: 'puh',
    r: 'rrr',
    s: 'sss',
    t: 'tuh',
    v: 'vvv',
    w: 'wuh',
    x: 'kss',
    y: 'yuh',
    z: 'zzz',
    kw: 'kw',
    ks: 'kss',
  };
  if (map[s]) return map[s];
  // If letter is vowel but sound text is the same letter, prefer short vowel
  if (letter) {
    const L = letter.toUpperCase();
    if (L === 'A' && s === 'a') return 'ah';
    if (L === 'E' && s === 'e') return 'eh';
    if (L === 'I' && s === 'i') return 'ih';
    if (L === 'O' && s === 'o') return 'aw';
    if (L === 'U' && s === 'u') return 'uh';
  }
  return sound;
};

export const speakPhonic = (sound: string, letterHint?: string) => {
  // Keep short sounds clear and steady, normalized for better articulation
  const speakable = normalizePhonic(sound, letterHint);
  speak(speakable, { rate: 0.65, pitch: 0.95, lang: 'en-US' });
};

export const speakPhonicForLetter = (letter: string, phonic: string, exampleWord?: string) => {
  const normalized = normalizePhonic(phonic, letter);
  const phrase = exampleWord
    ? `${normalized}, like ${exampleWord}`
    : `${normalized} sound`;
  speak(phrase, { rate: 0.7, pitch: 0.95, lang: 'en-US' });
};

export const speakWord = (word: string) => {
  // Slightly slower for clarity in whole words
  speak(word, { rate: 0.85, pitch: 1.0, lang: 'en-US' });
};

export const playCelebrationSound = () => {
  speak('Great job!', { rate: 1.0, pitch: 1.1, lang: 'en-US' });
};

export const playTryAgainSound = () => {
  speak("Let's try again.", { rate: 0.95, pitch: 1.0, lang: 'en-US' });
};
