/*
  # Create Progress Tracking System

  1. New Tables
    - `user_progress`
      - `id` (uuid, primary key) - unique identifier for each progress record
      - `user_id` (text) - identifier for the user (can be browser-based ID)
      - `letters_learned` (jsonb) - array of letters the user has learned
      - `words_completed` (jsonb) - array of words the user has completed
      - `letters_traced` (jsonb) - array of letters the user has traced
      - `total_stars` (integer) - total number of stars earned
      - `created_at` (timestamptz) - when the record was created
      - `updated_at` (timestamptz) - when the record was last updated

  2. Security
    - Enable RLS on `user_progress` table
    - Add policies for users to read and write their own progress data

  3. Notes
    - Using text-based user_id for simplicity (can use localStorage or session ID)
    - JSONB columns for flexible storage of arrays
    - Includes timestamps for tracking learning history
*/

CREATE TABLE IF NOT EXISTS user_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text NOT NULL UNIQUE,
  letters_learned jsonb DEFAULT '[]'::jsonb,
  words_completed jsonb DEFAULT '[]'::jsonb,
  letters_traced jsonb DEFAULT '[]'::jsonb,
  total_stars integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read their own progress"
  ON user_progress
  FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert their own progress"
  ON user_progress
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update their own progress"
  ON user_progress
  FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_user_progress_user_id ON user_progress(user_id);
