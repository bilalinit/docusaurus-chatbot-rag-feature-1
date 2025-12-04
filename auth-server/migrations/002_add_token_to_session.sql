-- Add token column to session table
ALTER TABLE "session" ADD COLUMN IF NOT EXISTS "token" TEXT;