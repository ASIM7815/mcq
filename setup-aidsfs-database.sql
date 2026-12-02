-- ============================================
-- AIDS FAILED SUBJECT - DATA STRUCTURES EXAM
-- Code: DSA200
-- Students: 98 (AIDS Department)
-- Questions: 25 random from 200 DSA MCQs
-- Marks: 25 (1 mark each)
-- Duration: 30 minutes with timer
-- ============================================

-- Drop existing tables if any
DROP TABLE IF EXISTS "AIDSFSRESULTS" CASCADE;
DROP TABLE IF EXISTS "AIDSFS" CASCADE;

-- ============================================
-- 1. CREATE STUDENTS TABLE
-- ============================================

CREATE TABLE "AIDSFS" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    unique_code VARCHAR(50) NOT NULL DEFAULT 'DSA200',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified_at TIMESTAMP
);

-- ============================================
-- 2. CREATE RESULTS TABLE
-- ============================================

CREATE TABLE "AIDSFSRESULTS" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    correct_answers INTEGER NOT NULL,
    wrong_answers INTEGER NOT NULL,
    total_questions INTEGER DEFAULT 25,
    marks DECIMAL(5,2) NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    user_answers JSONB,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (roll_number) REFERENCES "AIDSFS"(roll_number) ON DELETE CASCADE
);

-- ============================================
-- 3. INSERT AIDS STUDENTS (98 Students)
-- ============================================

-- Roll numbers: 160525747001 to 160525747096
INSERT INTO "AIDSFS" (roll_number, unique_code) VALUES
('160525747001', 'DSA200'),
('160525747002', 'DSA200'),
('160525747003', 'DSA200'),
('160525747004', 'DSA200'),
('160525747005', 'DSA200'),
('160525747006', 'DSA200'),
('160525747007', 'DSA200'),
('160525747008', 'DSA200'),
('160525747009', 'DSA200'),
('160525747010', 'DSA200'),
('160525747011', 'DSA200'),
('160525747012', 'DSA200'),
('160525747013', 'DSA200'),
('160525747014', 'DSA200'),
('160525747015', 'DSA200'),
('160525747016', 'DSA200'),
('160525747017', 'DSA200'),
('160525747018', 'DSA200'),
('160525747019', 'DSA200'),
('160525747020', 'DSA200'),
('160525747021', 'DSA200'),
('160525747022', 'DSA200'),
('160525747023', 'DSA200'),
('160525747024', 'DSA200'),
('160525747025', 'DSA200'),
('160525747026', 'DSA200'),
('160525747027', 'DSA200'),
('160525747028', 'DSA200'),
('160525747029', 'DSA200'),
('160525747030', 'DSA200'),
('160525747031', 'DSA200'),
('160525747032', 'DSA200'),
('160525747033', 'DSA200'),
('160525747034', 'DSA200'),
('160525747035', 'DSA200'),
('160525747036', 'DSA200'),
('160525747037', 'DSA200'),
('160525747038', 'DSA200'),
('160525747039', 'DSA200'),
('160525747040', 'DSA200'),
('160525747041', 'DSA200'),
('160525747042', 'DSA200'),
('160525747043', 'DSA200'),
('160525747044', 'DSA200'),
('160525747045', 'DSA200'),
('160525747046', 'DSA200'),
('160525747047', 'DSA200'),
('160525747048', 'DSA200'),
('160525747049', 'DSA200'),
('160525747050', 'DSA200'),
('160525747051', 'DSA200'),
('160525747052', 'DSA200'),
('160525747053', 'DSA200'),
('160525747054', 'DSA200'),
('160525747055', 'DSA200'),
('160525747056', 'DSA200'),
('160525747057', 'DSA200'),
('160525747058', 'DSA200'),
('160525747059', 'DSA200'),
('160525747060', 'DSA200'),
('160525747061', 'DSA200'),
('160525747062', 'DSA200'),
('160525747063', 'DSA200'),
('160525747064', 'DSA200'),
('160525747065', 'DSA200'),
('160525747066', 'DSA200'),
('160525747067', 'DSA200'),
('160525747068', 'DSA200'),
('160525747069', 'DSA200'),
('160525747070', 'DSA200'),
('160525747071', 'DSA200'),
('160525747072', 'DSA200'),
('160525747073', 'DSA200'),
('160525747074', 'DSA200'),
('160525747075', 'DSA200'),
('160525747076', 'DSA200'),
('160525747077', 'DSA200'),
('160525747078', 'DSA200'),
('160525747079', 'DSA200'),
('160525747080', 'DSA200'),
('160525747081', 'DSA200'),
('160525747082', 'DSA200'),
('160525747083', 'DSA200'),
('160525747084', 'DSA200'),
('160525747085', 'DSA200'),
('160525747086', 'DSA200'),
('160525747087', 'DSA200'),
('160525747088', 'DSA200'),
('160525747089', 'DSA200'),
('160525747090', 'DSA200'),
('160525747091', 'DSA200'),
('160525747092', 'DSA200'),
('160525747093', 'DSA200'),
('160525747094', 'DSA200'),
('160525747095', 'DSA200'),
('160525747096', 'DSA200'),
('160525747301', 'DSA200'),
('160525747119', 'DSA200');

-- ============================================
-- 4. CREATE INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX idx_aidsfs_rollno ON "AIDSFS"(roll_number);
CREATE INDEX idx_aidsfs_active ON "AIDSFS"(is_active);
CREATE INDEX idx_aidsfsresults_rollno ON "AIDSFSRESULTS"(roll_number);
CREATE INDEX idx_aidsfsresults_submitted ON "AIDSFSRESULTS"(submitted_at);

-- ============================================
-- 5. VERIFY SETUP
-- ============================================

SELECT 
    'AIDS FS Exam Setup' as status,
    COUNT(*) as total_students,
    COUNT(CASE WHEN is_active = true THEN 1 END) as active_students,
    MIN(roll_number) as first_roll,
    MAX(roll_number) as last_roll
FROM "AIDSFS";

-- ============================================
-- SUCCESS MESSAGE
-- ============================================

DO $$
BEGIN
    RAISE NOTICE '✅ AIDS FAILED SUBJECT EXAM CREATED SUCCESSFULLY!';
    RAISE NOTICE '📊 Exam Details:';
    RAISE NOTICE '   • Code: DSA200';
    RAISE NOTICE '   • Students: 98 (160525747001-096 + 160525747301 + 160525747119)';
    RAISE NOTICE '   • Questions: 25 random from 200 DSA MCQs';
    RAISE NOTICE '   • Marks: 25 (1 mark each)';
    RAISE NOTICE '   • Duration: 30 minutes with timer';
    RAISE NOTICE '   • Tables: AIDSFS, AIDSFSRESULTS';
    RAISE NOTICE '🎓 Students can now login with roll number and code DSA200';
END $$;
