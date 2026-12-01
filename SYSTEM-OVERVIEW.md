# 🎓 ISL ENGINEERING COLLEGE - EXAM PORTAL SYSTEM OVERVIEW

**Last Updated:** November 16, 2026

---

## 📊 SYSTEM ARCHITECTURE

### Technology Stack
- **Frontend**: HTML5 + Vanilla JavaScript + CSS3
- **Backend**: Node.js (Express.js v4.18.2)
- **Database**: Neon PostgreSQL (Serverless)
- **Deployment**: 
  - **Localhost**: `http://localhost:3000` (Development/Testing)
  - **Production**: Vercel (Auto-deploy from GitHub)

### Database Connection
```
Provider: Neon PostgreSQL
Type: Pooler Connection (pg library)
SSL: Required
Connection String: (stored in .env)
```

---

## 🎯 COMPLETE EXAM INVENTORY

### **Total Exams: 26 Active Exams**
- **27 Setup SQL Files** (database creation scripts)
- **18 Question Bank Files** (JavaScript MCQ pools)

---

## 📚 EXAM LIST BY DEPARTMENT

### 🔵 **CSE DEPARTMENT (5 Regular + 1 FS Exam)**

#### **2nd Year CSE (2 Exams)**
1. **Discrete Mathematics (DM)**
   - Code: `DM771`
   - Tables: `2ndyearstudentscse`, `2ndyearstudentscseresults`
   - Questions: 10/10 marks (from `dm-questions.js`)

2. **Data Structures (DSA)**
   - Code: `DSA771`
   - Tables: `2ndcsedsa`, `2nddsaresults`
   - Questions: 10/10 marks (from `dsa-questions.js`)

#### **3rd Year CSE (3 Exams)**
3. **Automata & Logic Circuits (ALC)**
   - Code: `ALC771`
   - Tables: `3rdcsealc`, `3rdcsealcresults`
   - Questions: 10/10 marks (from `alc-questions.js`)

4. **Computer Security (CS)**
   - Code: `CS771`
   - Tables: `3rdcsecs`, `3rdcsecsresults`
   - Questions: 10/10 marks (from `cs-questions.js`)

5. **Software Engineering (SE)**
   - Code: `SE771`
   - Tables: `3rdcsese`, `3rdcsesesresults`
   - Questions: 10/10 marks (from `se-questions.js`)

#### **3rd CSE Failed Subject (1 Exam)**
6. **📌 Data Structures FS Exam**
   - Code: `CSE2025` ⭐
   - Tables: `CSEFSEXAM`, `CSEFSRESULT`
   - Students: **228 students** (160525733001-218 + 160525733301-310)
   - Questions: **25 random from 200 MCQ pool** (from `dsa-cse-questions.js`)
   - Marks: **25 marks** (1 mark per question)
   - Duration: **30 minutes** with auto-submit timer
   - Status: ✅ **ACTIVE & DEPLOYED**

---

### 🟢 **IT DEPARTMENT (4 Regular + 1 FS Exam)**

#### **2nd Year IT (2 Exams)**
7. **Python Programming**
   - Code: `PY771`
   - Tables: `2nditpython`, `2nditpythonresults`
   - Questions: 10/10 marks (from `itpy-questions.js`)

8. **Discrete Mathematics**
   - Code: `DMS771`
   - Tables: `2nditdms`, `2nditdmsresults`
   - Questions: 10/10 marks (from `dm-questions.js`)

#### **3rd Year IT (2 Exams)**
9. **Automata & Logic Circuits (ALC)**
   - Code: `ITALC771`
   - Tables: `3rditalc`, `3rditalcresults`
   - Questions: 10/10 marks (from `italc-questions.js`)

10. **Machine Learning (ML)**
    - Code: `ML771`
    - Tables: `3rditml`, `3rditmlresults`
    - Questions: 10/10 marks (from `itml-questions.js`)

#### **IT Failed Subject (1 Exam)**
11. **📌 Data Structures FS Exam**
    - Code: `IT100` ⭐
    - Tables: `ITFS`, `ITFSRESULTS`
    - Students: **46 students** (160525737001-046)
    - Questions: **25 random from 200 MCQ pool** (from `dsa-cse-questions.js`)
    - Marks: **25 marks** (1 mark per question)
    - Duration: **30 minutes** with auto-submit timer
    - Status: ✅ **ACTIVE & READY TO DEPLOY**

---

### 🔴 **ECE DEPARTMENT (5 Regular + 2 FS Exams)**

#### **2nd Year ECE (2 Exams)**
11. **Digital Electronics (DE)**
    - Code: `DE771`
    - Tables: `2ndecede`, `2ndecederesults`
    - Questions: 10/10 marks (from `de-questions.js`)

12. **Signals & Systems**
    - Code: `SIGNAL771`
    - Tables: `2ndecesignal`, `2ndecesignalresults`
    - Questions: 10/10 marks (from `signals-questions.js`)

#### **3rd Year ECE (3 Exams)**
13. **Advanced Web Programming (AWP)**
    - Code: `EWP771`
    - Tables: `3rdeceewp`, `3rdeceewpresults`
    - Questions: 10/10 marks (from `awp-questions.js`)

14. **Digital Signal Processing (DSP)**
    - Code: `DSP771`
    - Tables: `3rdecedsp`, `3rdecedspresults`
    - Questions: 10/10 marks (from `dsp-questions.js`)

15. **Microprocessors (MPMC)**
    - Code: `MPMC771`
    - Tables: `3rdecempmc`, `3rdecempmcresults`
    - Questions: 10/10 marks (from `mpmc-questions.js`)

#### **ECE Failed Subject Exams (2 FS Exams)**
16. **📌 2nd ECE FS Python Exam**
    - Code: `FS2026` ⭐
    - Tables: `ECEFS`, `ECEFSRESULT`
    - Students: **13 students** (160525735001-009 + 160525735301-304)
    - Questions: **20 random from 60 MCQ pool** (from `fspython-questions.js`)
    - Marks: **25 marks**
    - Duration: **30 minutes** with auto-submit timer
    - Status: ✅ **ACTIVE & DEPLOYED**

17. **📌 3rd ECE FS Python IoT Exam**
    - Code: `FS2024` ⭐
    - Tables: `FSECESUPPLY`, `FSECESUPPLYRESULT`
    - Students: **24 students** (160524735001-020 + 160524735301-304)
    - Questions: **20 random from 50 MCQ pool** (from `pythoniot-questions.js`)
    - Marks: **25 marks**
    - Duration: **30 minutes** with auto-submit timer
    - Status: ✅ **ACTIVE & DEPLOYED**

---

### 🟡 **AIDS DEPARTMENT (6 Exams)**

#### **2nd Year AIDS (3 Exams)**
18. **Python Programming**
    - Code: `PYTHONAIDS117`
    - Tables: `2ndaidspy`, `2ndaidspyresults`
    - Students: **98 students** (160525747001-096 + 160525747301 + 160525747119)
    - Questions: 10/10 marks (from `itpy-questions.js`)

19. **Data Structures**
    - Code: `DSAAIDS117`
    - Tables: `2ndaidsdsa`, `2ndaidsdsaresults`
    - Students: **98 students** (same roll numbers as above)
    - Questions: 10/10 marks (from `dsa-questions.js`)

20. **Discrete Mathematics**
    - Code: `DMAIDS117`
    - Tables: `2ndaidsdm`, `2ndaidsdmresults`
    - Students: **98 students** (same roll numbers as above)
    - Questions: 10/10 marks (from `dm-questions.js`)

#### **3rd Year AIDS (3 Exams)**
21. **Artificial Intelligence (AI)**
    - Code: `AIAIDS210`
    - Tables: `3rdaidsai`, `3rdaidsairesults`
    - Students: **129 students** (160524747001-120 + 160524747301-305 + 4 backlog students)
    - Questions: 10/10 marks (from `ai-questions.js`)

22. **Internet of Things (IoT)**
    - Code: `IOTAIDS210`
    - Tables: `3rdaidsiot`, `3rdaidsiotresults`
    - Students: **129 students** (same roll numbers as AI)
    - Questions: 10/10 marks (from `iot-questions.js`)

23. **Automata & Logic Circuits (ALC)**
    - Code: `ALCAIDS210`
    - Tables: `3rdaidsalc`, `3rdaidsalcresults`
    - Students: **129 students** (same roll numbers as AI)
    - Questions: 10/10 marks (from `alc-questions.js`)

---

## 🔐 SECURITY & ANTI-CHEAT FEATURES

### Core Protection Systems

1. **Fullscreen Enforcement**
   - Exam runs in mandatory fullscreen mode
   - Exiting fullscreen = Violation detected
   - Auto-submit on violation

2. **10-Second Grace Period**
   - Mobile/tab switch triggers 10-second countdown
   - Visual countdown timer appears
   - "Continue" button returns to exam
   - Countdown expires = Auto-submit

3. **Tab/Window Switch Detection**
   - `visibilitychange` event monitoring
   - `blur` and `focus` event tracking
   - Multiple violation types tracked

4. **Prevention Features**
   - Right-click disabled
   - Text selection disabled
   - Copy/paste disabled
   - Browser back button confirmation
   - Keyboard shortcuts blocked (F12, Ctrl+Shift+I, etc.)

5. **One-Time Entry**
   - Students cannot re-enter after submission
   - Database check on login
   - Shows previous results if already submitted

---

## ⏱️ EXAM TIMER SYSTEM

### **Failed Subject (FS) Exams (4 FS Exams)**

**FS Exams with Timer:**
1. CSE2025 (3rd CSE DSA) - 30 min
2. FS2026 (2nd ECE Python) - 30 min
3. FS2024 (3rd ECE Python IoT) - 30 min
4. IT100 (IT DSA) - 30 min

---

## 📁 FILE STRUCTURE

### Core System Files
```
mcq/
├── index.html              # Main exam portal (login, rules, exam, results)
├── exam-script.js          # Exam logic (25 exam configs, timer, anti-cheat)
├── exam-styles.css         # Responsive CSS styling
├── server.js               # Express backend (API routes, pg connection)
├── package.json            # Node.js dependencies
├── vercel.json             # Vercel deployment config
├── .env                    # Database connection string (not in git)
├── backimage.png           # Background image
└── README.md               # System documentation
```

### Database Setup Files (27 Files)
```
├── setup-database.sql                  # Base tables (generic)
├── setup-ALL-AIDS-TABLES.sql          # All 6 AIDS exams (12 tables)
├── setup-2ndaidspy-database.sql       # Individual AIDS Python
├── setup-2ndaidsdsa-database.sql      # Individual AIDS DSA
├── setup-2ndaidsdm-database.sql       # Individual AIDS DM
├── setup-3rdaidsai-database.sql       # Individual AIDS AI
├── setup-3rdaidsiot-database.sql      # Individual AIDS IoT
├── setup-3rdaidsalc-database.sql      # Individual AIDS ALC
├── setup-csefsexam-database.sql       # CSE FS exam (228 students)
├── setup-ecefs-database.sql           # ECE 2nd FS exam (13 students)
├── setup-fsecesupply-database.sql     # ECE 3rd FS exam (24 students)
├── setup-dm-database.sql              # 2nd CSE DM
├── setup-dsa-database.sql             # 2nd CSE DSA
├── setup-alc-database.sql             # 3rd CSE ALC
├── setup-cs-database.sql              # 3rd CSE CS
├── setup-se-database.sql              # 3rd CSE SE
├── setup-italc-database.sql           # 3rd IT ALC
├── setup-itml-database.sql            # 3rd IT ML
├── setup-itpy-database.sql            # 2nd IT Python
├── setup-2nditdms-database.sql        # 2nd IT DM
├── setup-awp-database.sql             # 3rd ECE AWP
├── setup-dsp-database.sql             # 3rd ECE DSP
├── setup-mpmc-database.sql            # 3rd ECE MPMC
├── setup-de-database.sql              # 2nd ECE DE
├── setup-signals-database.sql         # 2nd ECE Signals
└── ... (and more)
```

### Question Banks (18 Files)
```
├── dm-questions.js                # Discrete Mathematics
├── dsa-questions.js               # Data Structures (10Q pool)
├── dsa-cse-questions.js           # DSA for CSE FS (200Q pool)
├── alc-questions.js               # Automata & Logic Circuits
├── cs-questions.js                # Computer Security
├── se-questions.js                # Software Engineering
├── italc-questions.js             # IT ALC
├── itml-questions.js              # IT Machine Learning
├── itpy-questions.js              # IT Python
├── awp-questions.js               # ECE Advanced Web Programming
├── dsp-questions.js               # ECE Digital Signal Processing
├── mpmc-questions.js              # ECE Microprocessors
├── de-questions.js                # ECE Digital Electronics
├── signals-questions.js           # ECE Signals & Systems
├── fspython-questions.js          # ECE 2nd FS Python (60Q pool)
├── pythoniot-questions.js         # ECE 3rd FS Python IoT (50Q pool)
├── ai-questions.js                # AIDS Artificial Intelligence
└── iot-questions.js               # AIDS Internet of Things
```

### Helper Scripts
```
├── quick-setup.sql            # Fast setup for testing
├── enable-all-exams.sql       # Activate all exam tables
├── disable-all-except-italc.sql  # Selective exam control
├── add-more-students.sql      # Student addition template
├── verify-tables.sql          # Database verification
├── test-db-connection.js      # Connection test script
└── add-performance-indexes.sql   # Database optimization
```

---

## 🔄 EXAM WORKFLOW

### Student Flow
1. **Login Screen**
   - Enter Roll Number (e.g., `160525733001`)
   - Enter Unique Code (e.g., `CSE2025`)
   - System validates credentials against database table

2. **Database Validation**
   - Checks if roll number exists in exam table
   - Verifies unique code matches
   - Checks if `is_active = true`
   - Checks if student already submitted (prevents re-entry)

3. **Rules Screen**
   - Shows exam instructions
   - Explains anti-cheat features
   - Displays timer info (for FS exams)
   - Student clicks "Start Exam"

4. **Exam Screen**
   - Enters fullscreen automatically
   - Loads random questions from pool
   - Timer starts (for FS exams)
   - Student answers questions
   - Navigation: Previous/Next buttons
   - Submit button available anytime

5. **Submission**
   - Calculate correct/wrong answers
   - Save results to database
   - Exit fullscreen
   - Show results screen

6. **Results Screen**
   - Display score, percentage
   - Show correct/wrong breakdown
   - Option to review answers
   - Cannot retake exam

---

## 🗄️ DATABASE SCHEMA PATTERN

### Student Table Structure
```sql
CREATE TABLE "ExamStudentsTable" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    unique_code VARCHAR(50) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified_at TIMESTAMP
);
```

### Results Table Structure
```sql
CREATE TABLE "ExamResultsTable" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    correct_answers INTEGER NOT NULL,
    wrong_answers INTEGER NOT NULL,
    total_questions INTEGER,
    marks DECIMAL(5,2) NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    user_answers JSONB,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (roll_number) REFERENCES "ExamStudentsTable"(roll_number)
);
```

---

## 🚀 API ENDPOINTS

### 1. POST `/api/validate-student`
**Purpose**: Validate student credentials

**Request Body:**
```json
{
  "rollNumber": "160525733001",
  "uniqueCode": "CSE2025",
  "tableName": "CSEFSEXAM"
}
```

**Response:**
```json
{
  "success": true,
  "valid": true,
  "student": { "roll_number": "160525733001", "unique_code": "CSE2025" }
}
```

### 2. POST `/api/save-results`
**Purpose**: Save exam results to database

**Request Body:**
```json
{
  "tableName": "CSEFSRESULT",
  "rollNumber": "160525733001",
  "correctAnswers": 20,
  "wrongAnswers": 5,
  "totalQuestions": 25,
  "marks": 20,
  "percentage": 80.00,
  "userAnswers": [...]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Results saved successfully",
  "data": { ... }
}
```

### 3. POST `/api/check-submission`
**Purpose**: Check if student already submitted exam

**Request Body:**
```json
{
  "rollNumber": "160525733001",
  "resultsTable": "CSEFSRESULT"
}
```

**Response:**
```json
{
  "success": true,
  "submitted": false,
  "data": null
}
```

### 4. POST `/api/db-query`
**Purpose**: Execute custom SQL queries (for testing)

**Request Body:**
```json
{
  "query": "SELECT * FROM CSEFSEXAM WHERE roll_number = $1",
  "params": ["160525733001"]
}
```

---

## 🎨 FRONTEND FEATURES

### Responsive Design
- Mobile-friendly interface
- Tablet optimization
- Desktop full-screen experience

### Visual Feedback
- Loading overlays during API calls
- Success/error alerts
- Timer color coding (FS exams)
- Question navigation indicators

### Accessibility
- Clear typography
- High contrast colors
- Keyboard navigation support
- Screen reader compatibility

---

## 🐛 COMMON ISSUES & SOLUTIONS

### Issue 1: "Results Not Saving"
**Cause**: Database tables don't exist
**Solution**: Run the appropriate `setup-*.sql` file in Neon Console

### Issue 2: "Invalid Credentials"
**Cause**: Roll number or code doesn't match database
**Solution**: Verify student is in correct exam table with correct code

### Issue 3: "Table Not Found"
**Cause**: Table name case sensitivity or missing tables
**Solution**: Check table names are UPPERCASE without quotes in config

### Issue 4: "Timer Not Appearing"
**Cause**: Exam not configured with `examDuration` property
**Solution**: Add `subjectConfig.examDuration = 30` for FS exams

### Issue 5: "Background Image Not Showing on Vercel"
**Cause**: Relative path `./backimage.png` doesn't work on Vercel
**Solution**: Use absolute path `/backimage.png` in CSS

### Issue 6: "Correct Answers Marked as Wrong"
**Bug**: Using `question.correctAnswer` instead of `question.correct`
**Solution**: Fixed in line 541-555 of `exam-script.js`

---

## 📈 SYSTEM STATISTICS

### Total Coverage
- **4 Departments**: CSE, IT, ECE, AIDS
- **25 Active Exams**
- **~500+ Total Students** across all departments
- **1300+ Questions** in question banks
- **27 Database Setup Scripts**
- **18 Question Bank Files**

### Largest Exams
1. **CSE2025** - 228 students (200 questions pool)
2. **AIDS 3rd Year** - 129 students per exam (3 exams)
3. **AIDS 2nd Year** - 98 students per exam (3 exams)

---

## 🔧 MAINTENANCE GUIDE

### Adding New Exam
1. Create question bank file: `newsubject-questions.js`
2. Create setup SQL file: `setup-newexam-database.sql`
3. Add exam config in `exam-script.js` (line ~65-195)
4. Run SQL setup in Neon Console
5. Test with sample roll number
6. Push to GitHub (auto-deploys to Vercel)

### Modifying Exam Code
1. Update `exam-script.js` unique code check
2. Update SQL setup file
3. Update existing database records:
   ```sql
   UPDATE "TableName" SET unique_code = 'NEWCODE123';
   ```
4. Test thoroughly before student access

### Database Backup
- Neon automatically backs up data
- Export tables manually via Neon Console if needed
- Keep local copies of setup SQL files

---

## 🌐 DEPLOYMENT STATUS

### Localhost (Development)
- **URL**: `http://localhost:3000`
- **Status**: ✅ Running
- **Port**: 3000
- **Start**: `npm start` or `node server.js`

### Vercel (Production)
- **Status**: ✅ Deployed & Auto-synced with GitHub
- **Build**: Automatic on git push
- **Environment**: Node.js 22+
- **Serverless**: Express runs as Vercel Function

### Database (Neon)
- **Status**: ✅ Connected
- **Connection**: Pooler (pg library)
- **Tables**: All 25+ exam tables created
- **SSL**: Required & Active

---

## 📞 SUPPORT & TROUBLESHOOTING

### Testing Checklist
- [ ] Localhost server running on port 3000
- [ ] Database connection successful (green checkmark in console)
- [ ] Student can login with valid credentials
- [ ] Questions load randomly from pool
- [ ] Timer appears and counts down (FS exams only)
- [ ] Anti-cheat features trigger correctly
- [ ] Results save to database
- [ ] Student cannot re-enter after submission
- [ ] Background image displays on both localhost and Vercel

### Quick Tests
```bash
# Test database connection
npm test

# Start server
npm start

# Test API endpoint
curl http://localhost:3000/api/health
```

---

## 🎯 NEXT STEPS & FUTURE ENHANCEMENTS

### Potential Improvements
1. **Admin Dashboard**
   - View all exam results
   - Export to Excel/CSV
   - Real-time exam monitoring

2. **Question Management**
   - Web interface to add/edit questions
   - Import questions from files
   - Question categorization by difficulty

3. **Analytics**
   - Student performance reports
   - Question difficulty analysis
   - Department-wise statistics

4. **Enhanced Security**
   - Face verification via webcam
   - Screenshot prevention
   - IP address logging

5. **Notifications**
   - Email results to students
   - SMS reminders
   - Exam schedule notifications

---

## ✅ SYSTEM STATUS: FULLY OPERATIONAL

**All 25 exams are ready for students!**

- ✅ Database connected and all tables created
- ✅ All question banks loaded
- ✅ Anti-cheat features active
- ✅ Timers working for FS exams
- ✅ Results saving correctly
- ✅ Deployed on Vercel
- ✅ Localhost server functional

**Last Verified**: November 16, 2026

---

**© 2026 ISL Engineering College - Online Exam Portal**
