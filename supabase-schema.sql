-- ============================================
-- Basic Next.js Project — Supabase Schema
-- Run this in your Supabase SQL Editor
-- ============================================

-- 1. Create the users table
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Create an index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- 3. Create an index on role for filtering
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

-- 4. Create a function to auto-update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 5. Create a trigger to auto-update updated_at
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- 6. Seed an admin user (password: "admin123" — change in production!)
-- The password hash below is bcrypt hash of "admin123"
INSERT INTO users (name, email, password, role)
VALUES (
  'Admin User',
  'admin@example.com',
  '$2b$10$vpSTWCsGgRWodGIM6tcLw.Yx.5I7Rwri/cxeQBCrxlXjU2HLX4H7G',
  'admin'
) ON CONFLICT (email) DO NOTHING;

-- 7. Seed a regular user (password: "user123" — change in production!)
INSERT INTO users (name, email, password, role)
VALUES (
  'John Doe',
  'user@example.com',
  '$2b$10$DfSAXPGixX64hmMPD25LkuJKbMSc9krsNlqCz4WbkQMrk7JP812TW',
  'user'
) ON CONFLICT (email) DO NOTHING;
