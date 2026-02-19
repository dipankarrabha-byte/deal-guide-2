/*
  # Create category scores table

  1. New Tables
    - `category_scores`
      - `id` (uuid, primary key) - Unique identifier for each category score record
      - `deal_id` (text) - Identifier for the deal
      - `category_name` (text) - Name of the category
      - `score` (integer) - Current score for the category
      - `created_at` (timestamptz) - Timestamp when the record was created
      - `updated_at` (timestamptz) - Timestamp when the record was last updated
      - `user_id` (uuid, nullable) - User who created/updated the score

  2. Security
    - Enable RLS on `category_scores` table
    - Add policy for anonymous users to read all category scores
    - Add policy for anonymous users to insert category scores
    - Add policy for anonymous users to update category scores
*/

CREATE TABLE IF NOT EXISTS category_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  deal_id text NOT NULL,
  category_name text NOT NULL,
  score integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  user_id uuid,
  UNIQUE(deal_id, category_name)
);

ALTER TABLE category_scores ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous read access to category scores"
  ON category_scores
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow anonymous insert access to category scores"
  ON category_scores
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow anonymous update access to category scores"
  ON category_scores
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);