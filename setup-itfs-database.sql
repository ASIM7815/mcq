-- ============================================
-- IT FAILED SUBJECT - DATA STRUCTURES EXAM
-- Code: IT100
-- Students: 46 (IT Department)
-- Questions: 25 random from 200 DSA MCQs
-- Marks: 25 (1 mark each)
-- Duration: 30 minutes with timer
-- ============================================

-- Drop existing tables if any
DROP TABLE IF EXISTS "ITFSRESULTS" CASCADE;
DROP TABLE IF EXISTS "ITFS" CASCADE;

-- ============================================
-- 1. CREATE STUDENTS TABLE
-- ============================================

CREATE TABLE "ITFS" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    unique_code VARCHAR(50) NOT NULL DEFAULT 'IT100',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified_at TIMESTAMP
);

-- ============================================
-- 2. CREATE RESULTS TABLE
-- ============================================

CREATE TABLE "ITFSRESULTS" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    correct_answers INTEGER NOT NULL,
    wrong_answers INTEGER NOT NULL,
    total_questions INTEGER DEFAULT 25,
    marks DECIMAL(5,2) NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    user_answers JSONB,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (roll_number) REFERENCES "ITFS"(roll_number) ON DELETE CASCADE
);

-- ============================================
-- 3. INSERT IT STUDENTS (46 Students)
-- ============================================

-- Roll numbers: 160525737001 to 160525737046
INSERT INTO "ITFS" (roll_number, unique_code) VALUES
('160525737001', 'IT100'),
('160525737002', 'IT100'),
('160525737003', 'IT100'),
('160525737004', 'IT100'),
('160525737005', 'IT100'),
('160525737006', 'IT100'),
('160525737007', 'IT100'),
('160525737008', 'IT100'),
('160525737009', 'IT100'),
('160525737010', 'IT100'),
('160525737011', 'IT100'),
('160525737012', 'IT100'),
('160525737013', 'IT100'),
('160525737014', 'IT100'),
('160525737015', 'IT100'),
('160525737016', 'IT100'),
('160525737017', 'IT100'),
('160525737018', 'IT100'),
('160525737019', 'IT100'),
('160525737020', 'IT100'),
('160525737021', 'IT100'),
('160525737022', 'IT100'),
('160525737023', 'IT100'),
('160525737024', 'IT100'),
('160525737025', 'IT100'),
('160525737026', 'IT100'),
('160525737027', 'IT100'),
('160525737028', 'IT100'),
('160525737029', 'IT100'),
('160525737030', 'IT100'),
('160525737031', 'IT100'),
('160525737032', 'IT100'),
('160525737033', 'IT100'),
('160525737034', 'IT100'),
('160525737035', 'IT100'),
('160525737036', 'IT100'),
('160525737037', 'IT100'),
('160525737038', 'IT100'),
('160525737039', 'IT100'),
('160525737040', 'IT100'),
('160525737041', 'IT100'),
('160525737042', 'IT100'),
('160525737043', 'IT100'),
('160525737044', 'IT100'),
('160525737045', 'IT100'),
('160525737046', 'IT100');

-- ============================================
-- 4. CREATE INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX idx_itfs_rollno ON "ITFS"(roll_number);
CREATE INDEX idx_itfs_active ON "ITFS"(is_active);
CREATE INDEX idx_itfsresults_rollno ON "ITFSRESULTS"(roll_number);
CREATE INDEX idx_itfsresults_submitted ON "ITFSRESULTS"(submitted_at);

-- ============================================
-- 5. VERIFY SETUP
-- ============================================

SELECT 
    'IT FS Exam Setup' as status,
    COUNT(*) as total_students,
    COUNT(CASE WHEN is_active = true THEN 1 END) as active_students,
    MIN(roll_number) as first_roll,
    MAX(roll_number) as last_roll
FROM "ITFS";

-- ============================================
-- 6. SAMPLE QUERIES FOR TESTING
-- ============================================

-- Check specific student
-- SELECT * FROM "ITFS" WHERE roll_number = '160525737001';

-- Check if student already submitted
-- SELECT * FROM "ITFSRESULTS" WHERE roll_number = '160525737001';

-- View all students
-- SELECT roll_number, unique_code, is_active, verified_at FROM "ITFS" ORDER BY roll_number;

-- ============================================
-- SUCCESS MESSAGE
-- ============================================

DO $$
BEGIN
    RAISE NOTICE '✅ IT FAILED SUBJECT EXAM CREATED SUCCESSFULLY!';
    RAISE NOTICE '📊 Exam Details:';
    RAISE NOTICE '   • Code: IT100';
    RAISE NOTICE '   • Students: 46 (160525737001-046)';
    RAISE NOTICE '   • Questions: 25 random from 200 DSA MCQs';
    RAISE NOTICE '   • Marks: 25 (1 mark each)';
    RAISE NOTICE '   • Duration: 30 minutes with timer';
    RAISE NOTICE '   • Tables: ITFS, ITFSRESULTS';
    RAISE NOTICE '🎓 Students can now login with roll number and code IT100';
END $$;

