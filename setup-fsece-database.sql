-- Setup Database for 2nd Year ECE FS Python Exam
-- 13 Students (160525735001-009 + 160525735301-304)
-- Unique Code: FSECE2026
-- Random 20 questions from 60 FS Python questions, 25 marks total
-- TABLE NAMES: FSECE2ND and FSECERESULT

-- ============================================
-- DROP EXISTING TABLES IF ANY
-- ============================================

DROP TABLE IF EXISTS "FSECE2ND" CASCADE;
DROP TABLE IF EXISTS "FSECERESULT" CASCADE;

-- ============================================
-- CREATE STUDENTS TABLE
-- ============================================

CREATE TABLE "FSECE2ND" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    unique_code VARCHAR(50) NOT NULL DEFAULT 'FSECE2026',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified_at TIMESTAMP
);

-- ============================================
-- CREATE RESULTS TABLE
-- ============================================

CREATE TABLE "FSECERESULT" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    correct_answers INTEGER NOT NULL,
    wrong_answers INTEGER NOT NULL,
    total_questions INTEGER DEFAULT 20,
    marks DECIMAL(5,2) NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    user_answers JSONB,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (roll_number) REFERENCES "FSECE2ND"(roll_number) ON DELETE CASCADE
);

-- ============================================
-- INSERT STUDENT ROLL NUMBERS
-- ============================================

-- Insert 160525735001 to 160525735009 (9 students)
INSERT INTO "FSECE2ND" (roll_number, unique_code) 
SELECT 
    '160525735' || LPAD(num::TEXT, 3, '0'),
    'FSECE2026'
FROM generate_series(1, 9) AS num;

-- Insert 160525735301 to 160525735304 (4 students)
INSERT INTO "FSECE2ND" (roll_number, unique_code) 
SELECT 
    '160525735' || LPAD((300 + num)::TEXT, 3, '0'),
    'FSECE2026'
FROM generate_series(1, 4) AS num;

-- ============================================
-- CREATE INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX idx_fsece2nd_rollno ON "FSECE2ND"(roll_number);
CREATE INDEX idx_fsece2nd_code ON "FSECE2ND"(unique_code);
CREATE INDEX idx_fsece2nd_active ON "FSECE2ND"(is_active);
CREATE INDEX idx_fseceresult_rollno ON "FSECERESULT"(roll_number);
CREATE INDEX idx_fseceresult_submitted ON "FSECERESULT"(submitted_at);

-- ============================================
-- VERIFY DATA
-- ============================================

SELECT 
    COUNT(*) as total_students,
    COUNT(CASE WHEN is_active = true THEN 1 END) as active_students,
    unique_code
FROM "FSECE2ND"
GROUP BY unique_code;

-- Show all students
SELECT * FROM "FSECE2ND" ORDER BY roll_number;

-- ============================================
-- SUCCESS MESSAGE
-- ============================================

DO $$
BEGIN
    RAISE NOTICE '✅ 2nd Year ECE FS Python Database Setup Complete!';
    RAISE NOTICE '📊 Total Students: 13';
    RAISE NOTICE '🔑 Unique Code: FSECE2026';
    RAISE NOTICE '📚 Questions: 60 (Random 20 per exam)';
    RAISE NOTICE '📝 Max Marks: 25';
    RAISE NOTICE '🐍 Topics: Python Basics, Functions, NumPy, Matplotlib, Data Analysis';
    RAISE NOTICE '📋 Tables: FSECE2ND (students) and FSECERESULT (results)';
END $$;
