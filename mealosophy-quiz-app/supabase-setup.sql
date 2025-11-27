-- ========================================
-- Mealosophy Quiz Responses Table
-- ========================================
-- Run this SQL in your Supabase SQL Editor:
-- https://supabase.com/dashboard/project/YOUR_PROJECT/sql/new

-- Create the quiz_responses table
CREATE TABLE IF NOT EXISTS quiz_responses (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- User Information
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    age INTEGER,
    city TEXT,
    gender TEXT,
    
    -- Dosha Scores (percentages)
    vata_score INTEGER,
    pitta_score INTEGER,
    kapha_score INTEGER,
    
    -- Calculated Results
    dosha_type TEXT,
    confidence INTEGER,
    
    -- Raw Answers (JSON)
    answers JSONB,
    demographic_answers JSONB,
    
    -- Tracking
    ip_address TEXT,
    user_agent TEXT,
    source TEXT,
    
    -- Email status
    email_sent BOOLEAN DEFAULT FALSE,
    email_sent_at TIMESTAMP WITH TIME ZONE
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_quiz_responses_email ON quiz_responses(email);

-- Create index on created_at for time-based queries
CREATE INDEX IF NOT EXISTS idx_quiz_responses_created_at ON quiz_responses(created_at DESC);

-- Create index on dosha_type for analytics
CREATE INDEX IF NOT EXISTS idx_quiz_responses_dosha_type ON quiz_responses(dosha_type);

-- ========================================
-- Row Level Security (RLS) Policies
-- ========================================

-- Enable RLS
ALTER TABLE quiz_responses ENABLE ROW LEVEL SECURITY;

-- Policy: Allow service role to insert (for API)
CREATE POLICY "Service role can insert quiz responses" 
ON quiz_responses 
FOR INSERT 
TO service_role 
WITH CHECK (true);

-- Policy: Allow service role to read all (for admin)
CREATE POLICY "Service role can read all quiz responses" 
ON quiz_responses 
FOR SELECT 
TO service_role 
USING (true);

-- ========================================
-- Useful Views for Analytics
-- ========================================

-- Daily submissions count
CREATE OR REPLACE VIEW quiz_daily_stats AS
SELECT 
    DATE(created_at) as date,
    COUNT(*) as submissions,
    COUNT(DISTINCT email) as unique_emails,
    AVG(confidence) as avg_confidence
FROM quiz_responses
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- Dosha distribution
CREATE OR REPLACE VIEW quiz_dosha_distribution AS
SELECT 
    dosha_type,
    COUNT(*) as count,
    ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM quiz_responses), 2) as percentage
FROM quiz_responses
WHERE dosha_type IS NOT NULL
GROUP BY dosha_type
ORDER BY count DESC;

-- City distribution
CREATE OR REPLACE VIEW quiz_city_distribution AS
SELECT 
    city,
    COUNT(*) as count
FROM quiz_responses
WHERE city IS NOT NULL
GROUP BY city
ORDER BY count DESC
LIMIT 20;

-- ========================================
-- Sample Queries
-- ========================================

-- Get all responses from last 7 days
-- SELECT * FROM quiz_responses 
-- WHERE created_at > NOW() - INTERVAL '7 days'
-- ORDER BY created_at DESC;

-- Get responses by dosha type
-- SELECT * FROM quiz_responses 
-- WHERE dosha_type = 'Vata'
-- ORDER BY created_at DESC;

-- Export data for analysis
-- SELECT name, email, city, dosha_type, vata_score, pitta_score, kapha_score, confidence, created_at
-- FROM quiz_responses
-- ORDER BY created_at DESC;
