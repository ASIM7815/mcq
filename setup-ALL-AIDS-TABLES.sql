-- ============================================
-- ALL AIDS EXAMS - COMBINED SETUP
-- Run this ONCE in Neon Database
-- ============================================

-- ============================================
-- 1. 2ND YEAR AIDS - PYTHON
-- ============================================

DROP TABLE IF EXISTS "2ndaidspy" CASCADE;
DROP TABLE IF EXISTS "2ndaidspyresults" CASCADE;

CREATE TABLE "2ndaidspy" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    unique_code VARCHAR(50) NOT NULL DEFAULT 'PYTHONAIDS117',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified_at TIMESTAMP
);

CREATE TABLE "2ndaidspyresults" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    correct_answers INTEGER NOT NULL,
    wrong_answers INTEGER NOT NULL,
    total_questions INTEGER DEFAULT 10,
    marks DECIMAL(5,2) NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    user_answers JSONB,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (roll_number) REFERENCES "2ndaidspy"(roll_number) ON DELETE CASCADE
);

-- Insert 160525747001 to 160525747096
INSERT INTO "2ndaidspy" (roll_number, unique_code) 
SELECT '160525747' || LPAD(num::TEXT, 3, '0'), 'PYTHONAIDS117'
FROM generate_series(1, 96) AS num;

INSERT INTO "2ndaidspy" (roll_number, unique_code) VALUES 
('160525747301', 'PYTHONAIDS117'),
('160525747119', 'PYTHONAIDS117');

CREATE INDEX idx_2ndaidspy_rollno ON "2ndaidspy"(roll_number);
CREATE INDEX idx_2ndaidspyresults_rollno ON "2ndaidspyresults"(roll_number);

-- ============================================
-- 2. 2ND YEAR AIDS - DSA
-- ============================================

DROP TABLE IF EXISTS "2ndaidsdsa" CASCADE;
DROP TABLE IF EXISTS "2ndaidsdsaresults" CASCADE;

CREATE TABLE "2ndaidsdsa" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    unique_code VARCHAR(50) NOT NULL DEFAULT 'DSAAIDS117',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified_at TIMESTAMP
);

CREATE TABLE "2ndaidsdsaresults" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    correct_answers INTEGER NOT NULL,
    wrong_answers INTEGER NOT NULL,
    total_questions INTEGER DEFAULT 10,
    marks DECIMAL(5,2) NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    user_answers JSONB,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (roll_number) REFERENCES "2ndaidsdsa"(roll_number) ON DELETE CASCADE
);

INSERT INTO "2ndaidsdsa" (roll_number, unique_code) 
SELECT '160525747' || LPAD(num::TEXT, 3, '0'), 'DSAAIDS117'
FROM generate_series(1, 96) AS num;

INSERT INTO "2ndaidsdsa" (roll_number, unique_code) VALUES 
('160525747301', 'DSAAIDS117'),
('160525747119', 'DSAAIDS117');

CREATE INDEX idx_2ndaidsdsa_rollno ON "2ndaidsdsa"(roll_number);
CREATE INDEX idx_2ndaidsdsaresults_rollno ON "2ndaidsdsaresults"(roll_number);

-- ============================================
-- 3. 2ND YEAR AIDS - DM
-- ============================================

DROP TABLE IF EXISTS "2ndaidsdm" CASCADE;
DROP TABLE IF EXISTS "2ndaidsdmresults" CASCADE;

CREATE TABLE "2ndaidsdm" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    unique_code VARCHAR(50) NOT NULL DEFAULT 'DMAIDS117',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified_at TIMESTAMP
);

CREATE TABLE "2ndaidsdmresults" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    correct_answers INTEGER NOT NULL,
    wrong_answers INTEGER NOT NULL,
    total_questions INTEGER DEFAULT 10,
    marks DECIMAL(5,2) NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    user_answers JSONB,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (roll_number) REFERENCES "2ndaidsdm"(roll_number) ON DELETE CASCADE
);

INSERT INTO "2ndaidsdm" (roll_number, unique_code) 
SELECT '160525747' || LPAD(num::TEXT, 3, '0'), 'DMAIDS117'
FROM generate_series(1, 96) AS num;

INSERT INTO "2ndaidsdm" (roll_number, unique_code) VALUES 
('160525747301', 'DMAIDS117'),
('160525747119', 'DMAIDS117');

CREATE INDEX idx_2ndaidsdm_rollno ON "2ndaidsdm"(roll_number);
CREATE INDEX idx_2ndaidsdmresults_rollno ON "2ndaidsdmresults"(roll_number);

-- ============================================
-- 4. 3RD YEAR AIDS - AI
-- ============================================

DROP TABLE IF EXISTS "3rdaidsai" CASCADE;
DROP TABLE IF EXISTS "3rdaidsairesults" CASCADE;

CREATE TABLE "3rdaidsai" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    unique_code VARCHAR(50) NOT NULL DEFAULT 'AIAIDS210',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified_at TIMESTAMP
);

CREATE TABLE "3rdaidsairesults" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    correct_answers INTEGER NOT NULL,
    wrong_answers INTEGER NOT NULL,
    total_questions INTEGER DEFAULT 10,
    marks DECIMAL(5,2) NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    user_answers JSONB,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (roll_number) REFERENCES "3rdaidsai"(roll_number) ON DELETE CASCADE
);

-- Insert 160524747001 to 160524747120
INSERT INTO "3rdaidsai" (roll_number, unique_code) 
SELECT '160524747' || LPAD(num::TEXT, 3, '0'), 'AIAIDS210'
FROM generate_series(1, 120) AS num;

-- Insert 160524747301 to 160524747305
INSERT INTO "3rdaidsai" (roll_number, unique_code) 
SELECT '160524747' || LPAD((300 + num)::TEXT, 3, '0'), 'AIAIDS210'
FROM generate_series(1, 5) AS num;

INSERT INTO "3rdaidsai" (roll_number, unique_code) VALUES 
('160522747016', 'AIAIDS210'),
('160523747073', 'AIAIDS210'),
('160523747081', 'AIAIDS210'),
('160523747100', 'AIAIDS210');

CREATE INDEX idx_3rdaidsai_rollno ON "3rdaidsai"(roll_number);
CREATE INDEX idx_3rdaidsairesults_rollno ON "3rdaidsairesults"(roll_number);

-- ============================================
-- 5. 3RD YEAR AIDS - IoT
-- ============================================

DROP TABLE IF EXISTS "3rdaidsiot" CASCADE;
DROP TABLE IF EXISTS "3rdaidsiotresults" CASCADE;

CREATE TABLE "3rdaidsiot" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    unique_code VARCHAR(50) NOT NULL DEFAULT 'IOTAIDS210',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified_at TIMESTAMP
);

CREATE TABLE "3rdaidsiotresults" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    correct_answers INTEGER NOT NULL,
    wrong_answers INTEGER NOT NULL,
    total_questions INTEGER DEFAULT 10,
    marks DECIMAL(5,2) NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    user_answers JSONB,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (roll_number) REFERENCES "3rdaidsiot"(roll_number) ON DELETE CASCADE
);

INSERT INTO "3rdaidsiot" (roll_number, unique_code) 
SELECT '160524747' || LPAD(num::TEXT, 3, '0'), 'IOTAIDS210'
FROM generate_series(1, 120) AS num;

INSERT INTO "3rdaidsiot" (roll_number, unique_code) 
SELECT '160524747' || LPAD((300 + num)::TEXT, 3, '0'), 'IOTAIDS210'
FROM generate_series(1, 5) AS num;

INSERT INTO "3rdaidsiot" (roll_number, unique_code) VALUES 
('160522747016', 'IOTAIDS210'),
('160523747073', 'IOTAIDS210'),
('160523747081', 'IOTAIDS210'),
('160523747100', 'IOTAIDS210');

CREATE INDEX idx_3rdaidsiot_rollno ON "3rdaidsiot"(roll_number);
CREATE INDEX idx_3rdaidsiotresults_rollno ON "3rdaidsiotresults"(roll_number);

-- ============================================
-- 6. 3RD YEAR AIDS - ALC
-- ============================================

DROP TABLE IF EXISTS "3rdaidsalc" CASCADE;
DROP TABLE IF EXISTS "3rdaidsalcresults" CASCADE;

CREATE TABLE "3rdaidsalc" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    unique_code VARCHAR(50) NOT NULL DEFAULT 'ALCAIDS210',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified_at TIMESTAMP
);

CREATE TABLE "3rdaidsalcresults" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    correct_answers INTEGER NOT NULL,
    wrong_answers INTEGER NOT NULL,
    total_questions INTEGER DEFAULT 10,
    marks DECIMAL(5,2) NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    user_answers JSONB,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (roll_number) REFERENCES "3rdaidsalc"(roll_number) ON DELETE CASCADE
);

INSERT INTO "3rdaidsalc" (roll_number, unique_code) 
SELECT '160524747' || LPAD(num::TEXT, 3, '0'), 'ALCAIDS210'
FROM generate_series(1, 120) AS num;

INSERT INTO "3rdaidsalc" (roll_number, unique_code) 
SELECT '160524747' || LPAD((300 + num)::TEXT, 3, '0'), 'ALCAIDS210'
FROM generate_series(1, 5) AS num;

INSERT INTO "3rdaidsalc" (roll_number, unique_code) VALUES 
('160522747016', 'ALCAIDS210'),
('160523747073', 'ALCAIDS210'),
('160523747081', 'ALCAIDS210'),
('160523747100', 'ALCAIDS210');

CREATE INDEX idx_3rdaidsalc_rollno ON "3rdaidsalc"(roll_number);
CREATE INDEX idx_3rdaidsalcresults_rollno ON "3rdaidsalcresults"(roll_number);

-- ============================================
-- VERIFY ALL TABLES CREATED
-- ============================================

SELECT 
    '2nd AIDS Python' as exam,
    (SELECT COUNT(*) FROM "2ndaidspy") as students,
    (SELECT COUNT(*) FROM "2ndaidspyresults") as results
UNION ALL
SELECT 
    '2nd AIDS DSA',
    (SELECT COUNT(*) FROM "2ndaidsdsa"),
    (SELECT COUNT(*) FROM "2ndaidsdsaresults")
UNION ALL
SELECT 
    '2nd AIDS DM',
    (SELECT COUNT(*) FROM "2ndaidsdm"),
    (SELECT COUNT(*) FROM "2ndaidsdmresults")
UNION ALL
SELECT 
    '3rd AIDS AI',
    (SELECT COUNT(*) FROM "3rdaidsai"),
    (SELECT COUNT(*) FROM "3rdaidsairesults")
UNION ALL
SELECT 
    '3rd AIDS IoT',
    (SELECT COUNT(*) FROM "3rdaidsiot"),
    (SELECT COUNT(*) FROM "3rdaidsiotresults")
UNION ALL
SELECT 
    '3rd AIDS ALC',
    (SELECT COUNT(*) FROM "3rdaidsalc"),
    (SELECT COUNT(*) FROM "3rdaidsalcresults");

-- ============================================
-- SUCCESS MESSAGE
-- ============================================

DO $$
BEGIN
    RAISE NOTICE '✅ ALL AIDS TABLES CREATED SUCCESSFULLY!';
    RAISE NOTICE '📊 2nd Year AIDS: Python (98), DSA (98), DM (98)';
    RAISE NOTICE '📊 3rd Year AIDS: AI (129), IoT (129), ALC (129)';
    RAISE NOTICE '🎓 Total: 6 exams for AIDS Department';
END $$;
