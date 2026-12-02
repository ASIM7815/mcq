-- ============================================
-- AIDS FAILED SUBJECT - DATA STRUCTURES EXAM
-- Code: AIDS200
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
    unique_code VARCHAR(50) NOT NULL DEFAULT 'AIDS200',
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
('160525747001', 'AIDS200'),
('160525747002', 'AIDS200'),
('160525747003', 'AIDS200'),
('160525747004', 'AIDS200'),
('160525747005', 'AIDS200'),
('160525747006', 'AIDS200'),
('160525747007', 'AIDS200'),
('160525747008', 'AIDS200'),
('160525747009', 'AIDS200'),
('160525747010', 'AIDS200'),
('160525747011', 'AIDS200'),
('160525747012', 'AIDS200'),
('160525747013', 'AIDS200'),
('160525747014', 'AIDS200'),
('160525747015', 'AIDS200'),
('160525747016', 'AIDS200'),
('160525747017', 'AIDS200'),
('160525747018', 'AIDS200'),
('160525747019', 'AIDS200'),
('160525747020', 'AIDS200'),
('160525747021', 'AIDS200'),
('160525747022', 'AIDS200'),
('160525747023', 'AIDS200'),
('160525747024', 'AIDS200'),
('160525747025', 'AIDS200'),
('160525747026', 'AIDS200'),
('160525747027', 'AIDS200'),
('160525747028', 'AIDS200'),
('160525747029', 'AIDS200'),
('160525747030', 'AIDS200'),
('160525747031', 'AIDS200'),
('160525747032', 'AIDS200'),
('160525747033', 'AIDS200'),
('160525747034', 'AIDS200'),
('160525747035', 'AIDS200'),
('160525747036', 'AIDS200'),
('160525747037', 'AIDS200'),
('160525747038', 'AIDS200'),
('160525747039', 'AIDS200'),
('160525747040', 'AIDS200'),
('160525747041', 'AIDS200'),
('160525747042', 'AIDS200'),
('160525747043', 'AIDS200'),
('160525747044', 'AIDS200'),
('160525747045', 'AIDS200'),
('160525747046', 'AIDS200'),
('160525747047', 'AIDS200'),
('160525747048', 'AIDS200'),
('160525747049', 'AIDS200'),
('160525747050', 'AIDS200'),
('160525747051', 'AIDS200'),
('160525747052', 'AIDS200'),
('160525747053', 'AIDS200'),
('160525747054', 'AIDS200'),
('160525747055', 'AIDS200'),
('160525747056', 'AIDS200'),
('160525747057', 'AIDS200'),
('160525747058', 'AIDS200'),
('160525747059', 'AIDS200'),
('160525747060', 'AIDS200'),
('160525747061', 'AIDS200'),
('160525747062', 'AIDS200'),
('160525747063', 'AIDS200'),
('160525747064', 'AIDS200'),
('160525747065', 'AIDS200'),
('160525747066', 'AIDS200'),
('160525747067', 'AIDS200'),
('160525747068', 'AIDS200'),
('160525747069', 'AIDS200'),
('160525747070', 'AIDS200'),
('160525747071', 'AIDS200'),
('160525747072', 'AIDS200'),
('160525747073', 'AIDS200'),
('160525747074', 'AIDS200'),
('160525747075', 'AIDS200'),
('160525747076', 'AIDS200'),
('160525747077', 'AIDS200'),
('160525747078', 'AIDS200'),
('160525747079', 'AIDS200'),
('160525747080', 'AIDS200'),
('160525747081', 'AIDS200'),
('160525747082', 'AIDS200'),
('160525747083', 'AIDS200'),
('160525747084', 'AIDS200'),
('160525747085', 'AIDS200'),
('160525747086', 'AIDS200'),
('160525747087', 'AIDS200'),
('160525747088', 'AIDS200'),
('160525747089', 'AIDS200'),
('160525747090', 'AIDS200'),
('160525747091', 'AIDS200'),
('160525747092', 'AIDS200'),
('160525747093', 'AIDS200'),
('160525747094', 'AIDS200'),
('160525747095', 'AIDS200'),
('160525747096', 'AIDS200'),
('160525747301', 'AIDS200'),
('160525747119', 'AIDS200');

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
    RAISE NOTICE '   • Code: AIDS200';
    RAISE NOTICE '   • Students: 98 (160525747001-096 + 160525747301 + 160525747119)';
    RAISE NOTICE '   • Questions: 25 random from 200 DSA MCQs';
    RAISE NOTICE '   • Marks: 25 (1 mark each)';
    RAISE NOTICE '   • Duration: 30 minutes with timer';
    RAISE NOTICE '   • Tables: AIDSFS, AIDSFSRESULTS';
    RAISE NOTICE '🎓 Students can now login with roll number and code AIDS200';
END $$;
