-- Setup Database for 3rd Year CSE FS Data Structures and Algorithms
-- 228 Students (160525733001-218 + 160525733301-310)
-- Unique Code: DSACSE2025
-- Random 25 questions from 200 DSA questions, 25 marks total (1 mark each)
-- 30 MINUTES TIMER
-- TABLE NAMES: CSEFSEXAM and CSEFSRESULT

-- ============================================
-- DROP EXISTING TABLES IF ANY
-- ============================================

DROP TABLE IF EXISTS "CSEFSEXAM" CASCADE;
DROP TABLE IF EXISTS "CSEFSRESULT" CASCADE;

-- ============================================
-- CREATE STUDENTS TABLE
-- ============================================

CREATE TABLE "CSEFSEXAM" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    unique_code VARCHAR(50) NOT NULL DEFAULT 'DSACSE2025',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified_at TIMESTAMP
);

-- ============================================
-- CREATE RESULTS TABLE
-- ============================================

CREATE TABLE "CSEFSRESULT" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    correct_answers INTEGER NOT NULL,
    wrong_answers INTEGER NOT NULL,
    total_questions INTEGER DEFAULT 25,
    marks DECIMAL(5,2) NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    user_answers JSONB,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (roll_number) REFERENCES "CSEFSEXAM"(roll_number) ON DELETE CASCADE
);

-- ============================================
-- INSERT STUDENT ROLL NUMBERS
-- ============================================

-- Insert 160525733001 to 160525733218 (218 students)
INSERT INTO "CSEFSEXAM" (roll_number, unique_code) 
SELECT 
    '160525733' || LPAD(num::TEXT, 3, '0'),
    'DSACSE2025'
FROM generate_series(1, 218) AS num;

-- Insert 160525733301 to 160525733310 (10 students)
INSERT INTO "CSEFSEXAM" (roll_number, unique_code) 
SELECT 
    '160525733' || LPAD((300 + num)::TEXT, 3, '0'),
    'DSACSE2025'
FROM generate_series(1, 10) AS num;

-- ============================================
-- CREATE INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX idx_csefsexam_rollno ON "CSEFSEXAM"(roll_number);
CREATE INDEX idx_csefsexam_code ON "CSEFSEXAM"(unique_code);
CREATE INDEX idx_csefsexam_active ON "CSEFSEXAM"(is_active);
CREATE INDEX idx_csefsresult_rollno ON "CSEFSRESULT"(roll_number);
CREATE INDEX idx_csefsresult_submitted ON "CSEFSRESULT"(submitted_at);

-- ============================================
-- VERIFY DATA
-- ============================================

SELECT 
    COUNT(*) as total_students,
    COUNT(CASE WHEN is_active = true THEN 1 END) as active_students,
    unique_code
FROM "CSEFSEXAM"
GROUP BY unique_code;

-- Show first 10 and last 10 students
(SELECT * FROM "CSEFSEXAM" ORDER BY roll_number LIMIT 10)
UNION ALL
(SELECT * FROM "CSEFSEXAM" ORDER BY roll_number DESC LIMIT 10);

-- ============================================
-- SUCCESS MESSAGE
-- ============================================

DO $$
BEGIN
    RAISE NOTICE '✅ 3rd Year CSE FS DSA Database Setup Complete!';
    RAISE NOTICE '📊 Total Students: 228';
    RAISE NOTICE '🔑 Unique Code: DSACSE2025';
    RAISE NOTICE '📚 Questions: 200 (Random 25 per exam)';
    RAISE NOTICE '📝 Max Marks: 25 (1 mark per question)';
    RAISE NOTICE '⏱️  Timer: 30 minutes';
    RAISE NOTICE '🎯 Topics: Algorithms, Arrays, Recursion, Queues, Hashing, Heaps, Trees, Graphs';
    RAISE NOTICE '📋 Tables: CSEFSEXAM (students) and CSEFSRESULT (results)';
END $$;
