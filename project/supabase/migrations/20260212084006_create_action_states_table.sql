/*
  # Action States Tracking

  1. New Tables
    - `action_states`
      - `id` (uuid, primary key) - Unique identifier for each action state record
      - `action_id` (text) - The ID of the action from the frontend
      - `status` (text) - Status of the action: 'active', 'resolved', or 'dismissed'
      - `resolved_at` (timestamptz) - Timestamp when the action was resolved or dismissed
      - `created_at` (timestamptz) - Timestamp when the record was created
      - `updated_at` (timestamptz) - Timestamp when the record was last updated
      - `user_id` (uuid) - Reference to the user who resolved/dismissed the action
      - `deal_id` (text) - The deal this action belongs to (for multi-deal support in future)

  2. Security
    - Enable RLS on `action_states` table
    - Add policy for authenticated users to read their own action states
    - Add policy for authenticated users to insert their own action states
    - Add policy for authenticated users to update their own action states

  3. Indexes
    - Index on action_id for faster lookups
    - Index on deal_id for filtering by deal
    - Composite index on (deal_id, status) for filtered queries
*/

CREATE TABLE IF NOT EXISTS action_states (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  action_id text NOT NULL,
  status text NOT NULL DEFAULT 'active',
  resolved_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  user_id uuid REFERENCES auth.users(id),
  deal_id text NOT NULL,
  CONSTRAINT valid_status CHECK (status IN ('active', 'resolved', 'dismissed'))
);

ALTER TABLE action_states ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own action states"
  ON action_states
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own action states"
  ON action_states
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own action states"
  ON action_states
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_action_states_action_id ON action_states(action_id);
CREATE INDEX IF NOT EXISTS idx_action_states_deal_id ON action_states(deal_id);
CREATE INDEX IF NOT EXISTS idx_action_states_deal_status ON action_states(deal_id, status);

CREATE OR REPLACE FUNCTION update_action_states_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER action_states_updated_at
  BEFORE UPDATE ON action_states
  FOR EACH ROW
  EXECUTE FUNCTION update_action_states_updated_at();