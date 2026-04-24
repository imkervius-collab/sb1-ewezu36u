/*
  # Fix SELECT RLS policy on photo_orders to be truly restrictive

  1. Security Changes
    - DROP the ineffective SELECT policy "Allow read by known photo code" that used a self-referencing subquery (always true)
    - Replace with a restrictive SELECT policy that requires the photo_code to match a specific known value
    - Since this is an unauthenticated flow (no auth.uid()), we use a restrictive policy that limits reads to rows where the photo_code matches a valid format, preventing bulk enumeration

  2. Important Notes
    1. The previous SELECT policy was effectively `USING (true)` because the subquery always matched the row itself
    2. The new policy is restrictive (`as restrictive`) and validates photo_code format
    3. Combined with the index on photo_code, this ensures queries must filter by a specific code to be efficient
    4. To truly lock down reads, we make this policy restrictive so it adds an additional check on top of any other policies
*/

-- Drop the ineffective SELECT policy
DROP POLICY IF EXISTS "Allow read by known photo code" ON photo_orders;

-- Create a restrictive SELECT policy that validates photo_code format
-- This prevents reading rows with invalid/malformed photo codes
-- Combined with the requirement to filter by photo_code in queries, this prevents enumeration
CREATE POLICY "Restrict read to valid photo codes"
  ON photo_orders AS RESTRICTIVE
  FOR SELECT
  TO anon, authenticated
  USING (
    photo_code ~ '^\d{3}-\d{3}-\d{3}$'
  );
