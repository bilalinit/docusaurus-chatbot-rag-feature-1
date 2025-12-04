-- Add learning preference fields to user table
ALTER TABLE "user" 
    ADD COLUMN IF NOT EXISTS "educationLevel" TEXT,
    ADD COLUMN IF NOT EXISTS "programmingExperience" TEXT,
    ADD COLUMN IF NOT EXISTS "roboticsBackground" TEXT;