# 🎓 IT FAILED SUBJECT EXAM - SETUP GUIDE

## 📋 Exam Details

**Exam Name**: IT Failed Subject - Data Structures  
**Department**: Information Technology (IT)  
**Unique Code**: `IT100`  
**Students**: 46 students  
**Questions**: 25 random MCQs from 200-question pool  
**Marks**: 25 (1 mark per question)  
**Duration**: 30 minutes with auto-submit timer  

---

## 👥 Student Roll Numbers (46 Students)

```
160525737001  160525737002  160525737003  160525737004  160525737005
160525737006  160525737007  160525737008  160525737009  160525737010
160525737011  160525737012  160525737013  160525737014  160525737015
160525737016  160525737017  160525737018  160525737019  160525737020
160525737021  160525737022  160525737023  160525737024  160525737025
160525737026  160525737027  160525737028  160525737029  160525737030
160525737031  160525737032  160525737033  160525737034  160525737035
160525737036  160525737037  160525737038  160525737039  160525737040
160525737041  160525737042  160525737043  160525737044  160525737045
160525737046
```

**Range**: 160525737001 to 160525737046 (46 students)

---

## 🗄️ Database Setup

### Step 1: Run SQL Setup File

1. Open **Neon Console**: https://console.neon.tech
2. Go to **SQL Editor**
3. Copy and paste the entire contents of `setup-itfs-database.sql`
4. Click **Run** to execute

### What Gets Created:

**Tables:**
- `ITFS` - Student credentials table (46 students)
- `ITFSRESULTS` - Exam results table

**Indexes:**
- `idx_itfs_rollno` - Fast roll number lookups
- `idx_itfs_active` - Active student filtering
- `idx_itfsresults_rollno` - Results lookup
- `idx_itfsresults_submitted` - Submission timestamp

---

## ✅ Verification

### Verify Tables Created

Run this query in Neon Console:

```sql
-- Check if tables exist and count students
SELECT 
    'ITFS Students' as table_name,
    COUNT(*) as total_students,
    COUNT(CASE WHEN is_active = true THEN 1 END) as active_students
FROM "ITFS";
```

**Expected Output:**
```
table_name      | total_students | active_students
ITFS Students   | 46             | 46
```

### Test Login Credentials

```sql
-- Test a sample student
SELECT * FROM "ITFS" WHERE roll_number = '160525737001';
```

**Expected Output:**
```
id | roll_number    | unique_code | is_active | created_at | verified_at
1  | 160525737001   | IT100       | true      | ...        | NULL
```

---

## 🎯 Exam Configuration

### Frontend Configuration (Already Added ✅)

The exam is already configured in `exam-script.js` with:

```javascript
else if (uniqueCode.toLowerCase() === 'it100') {
    currentSubject = 'IT FS Data Structures';
    subjectConfig.tableName = 'ITFS';
    subjectConfig.resultsTable = 'ITFSRESULTS';
    subjectConfig.questionBank = dsacseQuestions; // 200 DSA questions
    subjectConfig.totalQuestions = 25;
    subjectConfig.maxMarks = 25;
    subjectConfig.examDuration = 30; // 30-minute timer
}
```

### Question Bank

**Source**: `dsa-cse-questions.js` (same as CSE2025)  
**Total Questions**: 200 Data Structures MCQs  
**Selection**: 25 random questions per exam  

---

## 🧪 Testing the Exam

### Test Login

1. Open: http://localhost:3000 (or Vercel URL)
2. Enter Roll Number: `160525737001`
3. Enter Unique Code: `IT100`
4. Click **Continue**

### Expected Flow:

1. ✅ Student credentials validated
2. ✅ Rules screen appears
3. ✅ Click "Start Exam"
4. ✅ Fullscreen mode activated
5. ✅ 30-minute timer starts (blue → orange → red)
6. ✅ 25 random DSA questions loaded
7. ✅ Student answers questions
8. ✅ Submit exam
9. ✅ Results saved to `ITFSRESULTS` table
10. ✅ Results displayed (marks, percentage, correct/wrong)

---

## ⏱️ Timer Features

### Visual Indicators:
- **🔵 Blue** (25-30 minutes remaining)
- **🟠 Orange** (10-25 minutes remaining)
- **🔴 Red** (0-10 minutes remaining)

### Auto-Submit:
- Timer counts down from 30:00 to 0:00
- At 0:00, exam automatically submits
- No extension possible after time expires

---

## 🔐 Security Features

Same as all FS exams:

✅ **Fullscreen Mode** - Mandatory  
✅ **10-Second Grace Period** - Tab switch warning  
✅ **Violation Detection** - Auto-submit on violations  
✅ **One-Time Entry** - Cannot retake after submission  
✅ **Anti-Cheat** - Right-click, copy/paste disabled  

---

## 📊 Viewing Results

### Check Individual Student Result

```sql
SELECT 
    roll_number,
    correct_answers,
    wrong_answers,
    marks,
    percentage,
    submitted_at
FROM "ITFSRESULTS"
WHERE roll_number = '160525737001';
```

### View All Results

```sql
SELECT 
    roll_number,
    marks,
    percentage,
    correct_answers,
    wrong_answers,
    submitted_at
FROM "ITFSRESULTS"
ORDER BY percentage DESC;
```

### Statistics

```sql
SELECT 
    COUNT(*) as total_submissions,
    AVG(percentage) as average_percentage,
    MAX(marks) as highest_marks,
    MIN(marks) as lowest_marks,
    AVG(marks) as average_marks
FROM "ITFSRESULTS";
```

---

## 🚨 Troubleshooting

### Issue: "Invalid credentials"
**Cause**: Roll number not in database or wrong code  
**Solution**: Verify student exists:
```sql
SELECT * FROM "ITFS" WHERE roll_number = '160525737001';
```

### Issue: "Table ITFS does not exist"
**Cause**: SQL setup not run  
**Solution**: Run `setup-itfs-database.sql` in Neon Console

### Issue: "Student already submitted"
**Cause**: Student already took exam  
**Solution**: This is normal - students cannot retake. To reset:
```sql
DELETE FROM "ITFSRESULTS" WHERE roll_number = '160525737001';
```

### Issue: Timer not appearing
**Cause**: Browser cache or config error  
**Solution**: 
1. Hard refresh browser (Ctrl+Shift+R)
2. Check `examDuration` is set in exam-script.js
3. Clear browser cache

---

## 📝 Adding More Students

If you need to add more IT students later:

```sql
INSERT INTO "ITFS" (roll_number, unique_code) VALUES
('160525737047', 'IT100'),
('160525737048', 'IT100');
-- Add more as needed
```

---

## 🔄 Deployment

### After Database Setup:

1. **Localhost**: Already working (server.js running)
2. **Vercel**: 
   ```bash
   git add .
   git commit -m "Added IT FS exam (IT100) with 46 students"
   git push origin main
   ```
   - Vercel auto-deploys from GitHub
   - Wait 1-2 minutes for deployment
   - Test on Vercel URL

---

## 📋 Summary

| Property | Value |
|----------|-------|
| **Exam Code** | IT100 |
| **Department** | IT (Information Technology) |
| **Subject** | Data Structures (Failed Subject) |
| **Students** | 46 (160525737001-046) |
| **Questions** | 25 from 200-question pool |
| **Marks** | 25 (1 mark each) |
| **Duration** | 30 minutes |
| **Timer** | ✅ Yes (auto-submit) |
| **Tables** | ITFS, ITFSRESULTS |
| **Question Bank** | dsa-cse-questions.js |
| **Status** | ✅ Ready to Deploy |

---

## ✅ Checklist Before Student Access

- [ ] Run `setup-itfs-database.sql` in Neon Console
- [ ] Verify 46 students exist in `ITFS` table
- [ ] Test login with sample roll number (160525737001)
- [ ] Verify timer starts and counts down
- [ ] Test exam submission
- [ ] Check result saves to `ITFSRESULTS` table
- [ ] Deploy to Vercel (git push)
- [ ] Test on production URL
- [ ] Inform students of exam code: **IT100**

---

## 🎓 Student Instructions

**To Take the IT Failed Subject Exam:**

1. Go to exam portal URL
2. Enter your **Roll Number** (e.g., 160525737001)
3. Enter Unique Code: **IT100**
4. Click Continue
5. Read all rules carefully
6. Click "Start Exam" to begin
7. You have **30 minutes** to complete 25 questions
8. Timer will be visible at top of screen
9. Click "Submit Exam" when finished
10. View your results immediately

**Important:**
- Exam runs in fullscreen mode
- Cannot exit fullscreen during exam
- Cannot retake exam after submission
- Timer auto-submits at 0:00

---

**Setup Complete! IT FS Exam (IT100) is ready for 46 students! 🎉**

**© 2026 ISL Engineering College**
