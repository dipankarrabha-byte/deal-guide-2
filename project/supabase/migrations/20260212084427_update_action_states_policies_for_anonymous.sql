/*
  # Update Action States Policies for Anonymous Access

  1. Changes
    - Drop existing restrictive policies
    - Add new policies that allow anonymous access
    - Allow anyone to read, insert, and update action states (appropriate for demo app)

  2. Security
    - Policies now permit anonymous access since this is a demo application
    - Users can read all action states
    - Users can insert action states without authentication
    - Users can update action states without authentication
*/

DROP POLICY IF EXISTS "Users can read own action states" ON action_states;
DROP POLICY IF EXISTS "Users can insert own action states" ON action_states;
DROP POLICY IF EXISTS "Users can update own action states" ON action_states;

CREATE POLICY "Anyone can read action states"
  ON action_states
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can insert action states"
  ON action_states
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can update action states"
  ON action_states
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete action states"
  ON action_states
  FOR DELETE
  TO anon, authenticated
  USING (true);