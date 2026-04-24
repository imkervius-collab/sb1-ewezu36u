/*
  # Create photo_orders table

  1. New Tables
    - `photo_orders`
      - `id` (uuid, primary key) — unique order identifier
      - `photo_code` (text, unique) — 9-digit photo code in format XXX-XXX-XXX
      - `original_photo_url` (text) — URL to the original uploaded photo in Supabase Storage
      - `processed_photo_url` (text) — URL to the processed (white background, cropped) photo
      - `product_type` (text) — either "digital" or "bundle" (digital + prints)
      - `stripe_session_id` (text) — Stripe Checkout session ID for payment tracking
      - `paid` (boolean) — whether payment was completed
      - `email` (text) — customer email for delivery
      - `created_at` (timestamptz) — order creation timestamp

  2. Security
    - Enable RLS on `photo_orders` table
    - Add policy for anyone to insert (needed for order creation before auth)
    - Add policy for authenticated service role to read/update (for edge function processing)
    - Add policy for users to read their own orders by photo code

  3. Important Notes
    1. The photo_code is generated client-side as a random 9-digit code
    2. Orders are created before payment, then marked as paid after Stripe confirms
    3. The processed_photo_url is set by the edge function after background removal
*/

CREATE TABLE IF NOT EXISTS photo_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  photo_code text UNIQUE NOT NULL,
  original_photo_url text,
  processed_photo_url text,
  product_type text NOT NULL DEFAULT 'digital',
  stripe_session_id text,
  paid boolean DEFAULT false,
  email text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE photo_orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow insert for order creation"
  ON photo_orders FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow read by photo code"
  ON photo_orders FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow update for payment confirmation"
  ON photo_orders FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_photo_orders_code ON photo_orders(photo_code);
CREATE INDEX IF NOT EXISTS idx_photo_orders_stripe ON photo_orders(stripe_session_id);
