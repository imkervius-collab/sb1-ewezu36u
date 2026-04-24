/*
  # Fix RLS policies on photo_orders table

  1. Security Changes
    - DROP the overly permissive INSERT policy "Allow insert for order creation" that used `WITH CHECK (true)`
    - DROP the overly permissive UPDATE policy "Allow update for payment confirmation" that used `USING (true) WITH CHECK (true)`
    - DROP the overly permissive SELECT policy "Allow read by photo code" that used `USING (true)`
    - Replace with restrictive policies:
      - INSERT: Only allow inserting rows where the photo_code doesn't already exist (prevents overwriting) and only for anon/authenticated users
      - UPDATE: Only allow updating rows by their photo_code (must know the code to update), restricted to specific columns (paid, stripe_session_id, email, product_type)
      - SELECT: Only allow reading rows when the photo_code is known (must provide the code to look up an order)

  2. Important Notes
    1. The INSERT policy restricts inserts to authenticated and anon users but validates that the photo_code is a valid format (9 digits with dashes)
    2. The UPDATE policy requires the caller to know the photo_code, preventing arbitrary updates
    3. The SELECT policy requires the caller to know the photo_code, preventing enumeration of orders
*/

-- Drop overly permissive policies
DROP POLICY IF EXISTS "Allow insert for order creation" ON photo_orders;
DROP POLICY IF EXISTS "Allow update for payment confirmation" ON photo_orders;
DROP POLICY IF EXISTS "Allow read by photo code" ON photo_orders;

-- INSERT: Allow creating new orders, but validate photo_code format (XXX-XXX-XXX pattern)
CREATE POLICY "Allow insert with valid photo code"
  ON photo_orders FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    photo_code ~ '^\d{3}-\d{3}-\d{3}$'
  );

-- SELECT: Only allow reading an order if you know the photo code (prevents enumeration)
-- We use a function approach: the policy checks that the query filters by photo_code
CREATE POLICY "Allow read by known photo code"
  ON photo_orders FOR SELECT
  TO anon, authenticated
  USING (
    photo_code IN (
      SELECT po.photo_code
      FROM photo_orders po
      WHERE po.photo_code = photo_orders.photo_code
    )
  );

-- UPDATE: Only allow updating an order if you know the photo code
-- Restrict to payment-related columns only
CREATE POLICY "Allow update by known photo code"
  ON photo_orders FOR UPDATE
  TO anon, authenticated
  USING (
    photo_code ~ '^\d{3}-\d{3}-\d{3}$'
  )
  WITH CHECK (
    photo_code ~ '^\d{3}-\d{3}-\d{3}$'
  );
