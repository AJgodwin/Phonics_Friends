# Phonics Friends

A fully functional, autism-friendly educational website for teaching phonics and early literacy to children with special needs.

## Features

### Core Learning Modules

1. **Learn Phonics** - Interactive alphabet cards (A-Z) where each card:
   - Speaks the letter name when tapped
   - Speaks the phonics sound (e.g., A → "aah", B → "buh")
   - Shows a gentle animation
   - Displays a visual emoji cue

2. **Tracing Letters** - Letter tracing module with:
   - Interactive canvas for finger or mouse tracing
   - Large, clear letter templates
   - Visual guides for proper letter formation
   - Success celebration when completed

3. **Word Builder** - Drag-and-drop word formation game:
   - Build simple words: cat, dog, sun, cup, bag, hat, pen, bed
   - Audio pronunciation when completed
   - Visual picture representation of each word
   - Gentle celebration animations

4. **Progress Tracking** - Shows achievements including:
   - Letters learned
   - Words completed
   - Letters traced
   - Total stars earned

5. **Settings** - Comprehensive accessibility controls:
   - Sound effects toggle
   - Animation toggle (reduced motion)
   - High contrast mode
   - Dark mode

## Design Principles

### Autism-Friendly Features

- **Soft Pastel Colors** - Calming, non-overstimulating color palette
- **Large Buttons** - Easy to tap and see
- **Minimal Text** - Clear, simple language
- **Clear Spacing** - Uncluttered, predictable layout
- **Visual Icons** - Every action has a visual representation
- **Calming Animations** - Gentle, smooth transitions (can be disabled)
- **Visual Reinforcement** - Stars, positive feedback, gentle celebrations
- **Dark Mode** - Optional for sensory comfort
- **High Contrast** - For better visibility
- **Reduced Animation** - For motion sensitivity

## Technology Stack

- **React** - Component-based UI
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth, gentle animations
- **Supabase** - Database for progress tracking
- **Web Speech API** - Text-to-speech functionality
- **Vite** - Fast build tool

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navigation.tsx  # Bottom navigation bar
│   ├── LetterCard.tsx  # Interactive alphabet card
│   └── TracingCanvas.tsx # Letter tracing component
├── contexts/            # React contexts
│   ├── SettingsContext.tsx  # Settings management
│   └── ProgressContext.tsx  # Progress tracking
├── data/                # Data structures
│   └── alphabetData.ts  # Letter and word data
├── lib/                 # Utilities
│   └── supabase.ts     # Supabase client
├── pages/               # Application pages
│   ├── HomePage.tsx    # Welcome screen
│   ├── PhonicsPage.tsx # Letter learning
│   ├── TracingPage.tsx # Letter tracing
│   ├── WordBuilderPage.tsx # Word building
│   ├── ProgressPage.tsx # Progress tracking
│   └── SettingsPage.tsx # Accessibility settings
├── utils/               # Helper functions
│   └── speech.ts       # Text-to-speech utilities
├── App.tsx             # Main application
└── main.tsx            # Application entry point
```

## Key Components

### LetterCard
Interactive card that displays a letter with:
- Letter name
- Phonics sound button
- Visual emoji
- Example word
- Smooth animations

### TracingCanvas
Drawing canvas for letter tracing with:
- Touch and mouse support
- Smooth stroke rendering
- Clear and done buttons
- Letter template overlay

### Navigation
Bottom navigation bar with:
- Large, accessible buttons
- Visual icons
- Active state indicators
- Smooth transitions

## Accessibility Features

The application includes comprehensive accessibility features:

1. **Visual Accessibility**
   - High contrast mode
   - Dark mode for reduced eye strain
   - Clear visual hierarchy
   - Large, readable fonts

2. **Motion Accessibility**
   - Reduced animation option
   - Smooth, gentle transitions
   - No rapid flashing or sudden movements

3. **Audio Accessibility**
   - Toggle for all sound effects
   - Clear, child-friendly voice
   - Visual captions for all interactions

4. **Cognitive Accessibility**
   - Simple, predictable navigation
   - Clear visual feedback
   - Consistent patterns
   - Minimal distractions

## Database Schema

### user_progress table
- `id` - Unique identifier
- `user_id` - Browser-based user identifier
- `letters_learned` - Array of learned letters
- `words_completed` - Array of completed words
- `letters_traced` - Array of traced letters
- `total_stars` - Total stars earned
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

## Getting Started

The application is ready to use. All pages are accessible through the bottom navigation bar:

- **Home** - Welcome page
- **Learn** - Alphabet cards with sounds
- **Trace** - Letter tracing practice
- **Build** - Word building game
- **Progress** - View achievements
- **Settings** - Adjust preferences

## Progress Tracking

Progress is automatically saved to the Supabase database:
- Each letter learned earns 1 star
- Each word completed earns 2 stars
- Each letter traced earns 1 star

Progress persists across sessions using localStorage and Supabase.

## Customization

All settings are user-configurable:
- Sound can be enabled/disabled
- Animations can be reduced
- High contrast mode available
- Dark mode available

Settings are saved to localStorage and persist across sessions.
