# Database Setup Guide - Run These SQL Files in Neon

## 🚨 CRITICAL: You Must Run These SQL Files in Neon Console

The exam results are not saving because the database tables don't exist yet. Follow these steps:

---

## Step 1: Access Your Neon Database

1. Go to https://console.neon.tech
2. Select your project (the one connected to your Vercel app)
3. Click on **"SQL Editor"** or **"Query"** tab
4. You should see a SQL editor where you can paste and run queries

---

## Step 2: Run the AIDS Exams Setup (All 6 Exams at Once)

**File to run:** `setup-ALL-AIDS-TABLES.sql`

This single file creates tables for:
- 2nd AIDS Python (98 students) - Code: PYTHONAIDS117
- 2nd AIDS DSA (98 students) - Code: DSAAIDS117  
- 2nd AIDS DM (98 students) - Code: DMAIDS117
- 3rd AIDS AI (129 students) - Code: AIAIDS210
- 3rd AIDS IoT (129 students) - Code: IOTAIDS210
- 3rd AIDS ALC (129 students) - Code: ALCAIDS210

**How to run:**
```bash
# 1. Open the file on your computer:
#    /home/newuser/Music/fs/mcq/setup-ALL-AIDS-TABLES.sql

# 2. Copy ALL the contents (Ctrl+A, Ctrl+C)

# 3. Paste into Neon SQL Editor

# 4. Click "Run" or press Ctrl+Enter
```

**Expected result:** You should see messages like:
- ✅ "CREATE TABLE" (12 tables created - 6 student tables + 6 results tables)
- ✅ "INSERT 0 98" (students inserted)
- ✅ "CREATE INDEX" (indexes created)

---

## Step 3: Run the ECE FS Python Exam Setup

**File to run:** `setup-2ndecefs-database.sql`

This creates tables for:
- 2nd ECE FS Python (13 students) - Code: FSECE2026
- 20 questions per exam, 25 marks total

**How to run:**
```bash
# 1. Open the file:
#    /home/newuser/Music/fs/mcq/setup-2ndecefs-database.sql

# 2. Copy ALL contents

# 3. Paste into Neon SQL Editor

# 4. Click "Run"
```

**Expected result:**
- ✅ "CREATE TABLE" (2 tables: 2ndecefs + 2ndecefsresults)
- ✅ "INSERT 0 13" (13 students inserted)

---

## Step 4: Verify All Tables Were Created

**File to run:** `verify-tables.sql`

This checks that all tables exist and shows student counts.

**How to run:**
```bash
# 1. Open verify-tables.sql (already open in your editor)

# 2. Copy the contents

# 3. Paste into Neon SQL Editor

# 4. Click "Run"
```

**Expected results:**
```
table_name                  | table_schema
----------------------------|-------------
2ndaidsdmresults           | public
2ndaidsdsaresults          | public
2ndaidspyresults           | public
2ndecefsresults            | public
3rdaidsairesults           | public
3rdaidsalcresults          | public
3rdaidsiotresults          | public
... (and more results tables)

description                 | count
----------------------------|------
3rdaidsai students         | 129
3rdaidsiot students        | 129
3rdaidsalc students        | 129
2ndaidspy students         | 98
2ndaidsdsa students        | 98
2ndaidsdm students         | 98
```

---

## Step 5: Test an Exam Submission

After running all SQL files:

1. **Open your exam portal** (Vercel URL)
2. **Press F12** to open Developer Console
3. **Click on "Console" tab**
4. **Take any AIDS or ECE FS exam:**
   - 2nd AIDS Python: Use roll `160525747001` + code `PYTHONAIDS117`
   - 2nd ECE FS: Use roll `160525735001` + code `FSECE2026`
5. **Answer questions and submit**
6. **Watch the Console** for messages

**✅ SUCCESS looks like:**
```
Validating with code: PYTHONAIDS117
Validation successful
Starting exam...
Saving results to table: 2ndaidspyresults
Results saved successfully!
```

**❌ FAILURE looks like:**
```
Error saving results: relation "2ndaidspyresults" does not exist
```

If you see the error, the SQL files weren't run successfully.

---

## Step 6: Check Results in Database

After a successful exam submission, verify results were saved:

**Run this query in Neon:**
```sql
-- Check if results were saved
SELECT * FROM "2ndaidspyresults" ORDER BY submitted_at DESC LIMIT 5;
SELECT * FROM "3rdaidsairesults" ORDER BY submitted_at DESC LIMIT 5;
SELECT * FROM "2ndecefsresults" ORDER BY submitted_at DESC LIMIT 5;
```

You should see the submitted exam results with:
- roll_number
- correct_answers
- wrong_answers
- marks
- percentage
- submitted_at timestamp

---

## Troubleshooting

### "Cannot connect to Neon"
- Check your `.env` file has correct `DATABASE_URL`
- Verify Vercel environment variables match `.env`

### "Table already exists" error
- This is OK! It means tables were already created
- The SQL files have `DROP TABLE IF EXISTS` to handle this

### "Permission denied"
- Make sure you're logged into the correct Neon project
- Check you have admin/owner role on the database

### Results still not saving after running SQL
- Clear browser cache and reload
- Check browser console (F12) for exact error
- Verify deployment is using latest code (commit `82ba0a3`)
- Share the console error message with me

---

## Summary of What Gets Created

**Total Tables:** 14 student tables + 14 results tables = **28 tables**

**AIDS Exams (from setup-ALL-AIDS-TABLES.sql):**
- 2ndaidspy + 2ndaidspyresults (98 students)
- 2ndaidsdsa + 2ndaidsdsaresults (98 students)
- 2ndaidsdm + 2ndaidsdmresults (98 students)
- 3rdaidsai + 3rdaidsairesults (129 students)
- 3rdaidsiot + 3rdaidsiotresults (129 students)
- 3rdaidsalc + 3rdaidsalcresults (129 students)

**ECE FS Exam (from setup-2ndecefs-database.sql):**
- 2ndecefs + 2ndecefsresults (13 students)

**Previously Created Exams (should already exist):**
- CSE: dm, dsa, alc, cs, se
- IT: italc, itml, itpy, 2nditdms
- ECE: awp, dsp, mpmc, de, signals

---

## Quick Checklist

- [ ] Logged into Neon Console (https://console.neon.tech)
- [ ] Opened SQL Editor
- [ ] Ran `setup-ALL-AIDS-TABLES.sql` (creates 12 tables)
- [ ] Ran `setup-2ndecefs-database.sql` (creates 2 tables)
- [ ] Ran `verify-tables.sql` (checks tables exist)
- [ ] Tested exam submission with F12 Console open
- [ ] Verified results appear in Console: "Results saved successfully!"
- [ ] Checked database for saved results

---

**Once you complete these steps, all 21 exams will work perfectly!** 🎉

If you encounter any errors, copy the EXACT error message from the Console and share it with me.
