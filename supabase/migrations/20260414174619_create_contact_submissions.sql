/*
  # Create contact_submissions table

  ## Summary
  Stores form submissions from the Enna Chiusure landing page contact/quote form.

  ## New Tables
  - `contact_submissions`
    - `id` (uuid, primary key)
    - `nome` (text) - Full name of the requester
    - `telefono` (text) - Phone number
    - `email` (text) - Email address
    - `tipo_richiesta` (text) - Type of request (e.g. portone civile, industriale, etc.)
    - `messaggio` (text) - Free-text message
    - `created_at` (timestamptz) - Submission timestamp

  ## Security
  - RLS enabled
  - Anon users can INSERT (submit the form)
  - No SELECT policy for public (admin access via service role only)
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL DEFAULT '',
  telefono text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  tipo_richiesta text NOT NULL DEFAULT '',
  messaggio text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a contact form"
  ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);
