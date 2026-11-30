-- Setup Database for 3rd Year ECE FS Python for Embedded Hardware and IoT
-- 24 Students (160524735001-020 + 160524735301-304)
-- Unique Code: FS2024
-- Random 20 questions from 50 Python IoT questions, 25 marks total
-- TABLE NAMES: FSECESUPPLY and FSECESUPPLYRESULT

-- ============================================
-- DROP EXISTING TABLES IF ANY
-- ============================================

DROP TABLE IF EXISTS "FSECESUPPLY" CASCADE;
DROP TABLE IF EXISTS "FSECESUPPLYRESULT" CASCADE;

-- ============================================
-- CREATE STUDENTS TABLE
-- ============================================

CREATE TABLE "FSECESUPPLY" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    unique_code VARCHAR(50) NOT NULL DEFAULT 'FS2024',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified_at TIMESTAMP
);

-- ============================================
-- CREATE RESULTS TABLE
-- ============================================

CREATE TABLE "FSECESUPPLYRESULT" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    correct_answers INTEGER NOT NULL,
    wrong_answers INTEGER NOT NULL,
    total_questions INTEGER DEFAULT 20,
    marks DECIMAL(5,2) NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    user_answers JSONB,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (roll_number) REFERENCES "FSECESUPPLY"(roll_number) ON DELETE CASCADE
);

-- ============================================
-- INSERT STUDENT ROLL NUMBERS
-- ============================================

-- Insert 160524735001 to 160524735020 (20 students)
INSERT INTO "FSECESUPPLY" (roll_number, unique_code) 
SELECT 
    '160524735' || LPAD(num::TEXT, 3, '0'),
    'FS2024'
FROM generate_series(1, 20) AS num;

-- Insert 160524735301 to 160524735304 (4 students)
INSERT INTO "FSECESUPPLY" (roll_number, unique_code) 
SELECT 
    '160524735' || LPAD((300 + num)::TEXT, 3, '0'),
    'FS2024'
FROM generate_series(1, 4) AS num;

-- ============================================
-- CREATE INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX idx_fsecesupply_rollno ON "FSECESUPPLY"(roll_number);
CREATE INDEX idx_fsecesupply_code ON "FSECESUPPLY"(unique_code);
CREATE INDEX idx_fsecesupply_active ON "FSECESUPPLY"(is_active);
CREATE INDEX idx_fsecesupplyresult_rollno ON "FSECESUPPLYRESULT"(roll_number);
CREATE INDEX idx_fsecesupplyresult_submitted ON "FSECESUPPLYRESULT"(submitted_at);

-- ============================================
-- VERIFY DATA
-- ============================================

SELECT 
    COUNT(*) as total_students,
    COUNT(CASE WHEN is_active = true THEN 1 END) as active_students,
    unique_code
FROM "FSECESUPPLY"
GROUP BY unique_code;

-- Show all students
SELECT * FROM "FSECESUPPLY" ORDER BY roll_number;

-- ============================================
-- SUCCESS MESSAGE
-- ============================================

DO $$
BEGIN
    RAISE NOTICE '✅ 3rd Year ECE FS Python IoT Database Setup Complete!';
    RAISE NOTICE '📊 Total Students: 24';
    RAISE NOTICE '🔑 Unique Code: FS2024';
    RAISE NOTICE '📚 Questions: 50 (Random 20 per exam)';
    RAISE NOTICE '📝 Max Marks: 25';
    RAISE NOTICE '🐍 Topics: Hardware Interfacing, MicroPython, Testing, IoT, System Integration';
    RAISE NOTICE '📋 Tables: FSECESUPPLY (students) and FSECESUPPLYRESULT (results)';
END $$;
