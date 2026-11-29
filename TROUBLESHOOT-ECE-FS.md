# 🔧 ECE FS Exam - Troubleshooting Guide

## Issue: "Invalid credentials" Error at Login

### ✅ Fixes Applied (Just Pushed to GitHub)

**Commit:** `1ecafa2` - Case-insensitive validation  
**Commit:** `02818ce` - Fixed table names

### What Was Fixed:

1. **Table Names:** Removed quotes from ECE FS table names (`2ndecefs`, `2ndecefsresults`)
2. **Case-Insensitive Code:** SQL now accepts code in ANY case (FSECE2026 or fsece2026 or FsEcE2026)
3. **Better Error Messages:** Added debug info to see what's being checked

---

## 🧪 How to Test After Fix

### Step 1: Wait for Vercel Redeploy
- Vercel auto-deploys from GitHub (takes ~1-2 minutes)
- Check https://vercel.com/your-project/deployments
- Latest deployment should show commit `1ecafa2`

### Step 2: Clear Browser Cache
```
Press: Ctrl + Shift + Delete
Select: "Cached images and files"
Time range: "All time"
Click: "Clear data"
```

### Step 3: Test Login

**Open exam portal with F12 Console open**

#### Test Case 1: Uppercase Code
- Roll: `160525735001`
- Code: `FSECE2026` (all uppercase)
- Expected: ✅ Login successful

#### Test Case 2: Lowercase Code  
- Roll: `160525735001`
- Code: `fsece2026` (all lowercase)
- Expected: ✅ Login successful (now works with case-insensitive fix!)

#### Test Case 3: Mixed Case
- Roll: `160525735002`
- Code: `FsEcE2026` (mixed case)
- Expected: ✅ Login successful

#### Test Case 4: Different Roll Numbers
Try all these rolls with code `FSECE2026`:
- `160525735003` ✅
- `160525735009` ✅ (last in first range)
- `160525735301` ✅ (first in second range)
- `160525735304` ✅ (last student)

---

## 📋 What to Check in Console (F12)

### Successful Login Shows:
```
🔍 Validating student: {...}
✅ Student validated: 160525735001
Starting exam...
20 questions loaded for exam
```

### Failed Login Shows:
```
❌ Invalid credentials: {
  table: "2ndecefs",
  roll: "160525735001",  
  code: "FSECE2026"
}
```

**If you see the debug info above**, it means:
1. The API is working
2. The table query is running
3. But the student wasn't found in database

---

## 🔍 Verify Database Data

If login still fails, run these queries in Neon:

### Check if student exists:
```sql
SELECT * FROM "2ndecefs" 
WHERE roll_number = '160525735001';
```

**Expected result:**
- id: 1
- roll_number: 160525735001
- unique_code: FSECE2026
- is_active: true (or TRUE or t)

### Check exact unique_code value:
```sql
SELECT 
    roll_number,
    unique_code,
    length(unique_code) as code_length,
    is_active
FROM "2ndecefs" 
WHERE roll_number = '160525735001';
```

**Expected:**
- unique_code: `FSECE2026` (exactly 10 characters)
- code_length: `10`
- is_active: `true`

### Check all students:
```sql
SELECT COUNT(*) as total, 
       COUNT(CASE WHEN is_active = true THEN 1 END) as active
FROM "2ndecefs";
```

**Expected:**
- total: 13
- active: 13

---

## 🐛 Common Issues & Solutions

### Issue 1: "Invalid credentials" but data is correct in Neon
**Cause:** Browser cache has old JavaScript  
**Solution:**
1. Hard refresh: Ctrl + Shift + R
2. Clear cache: Ctrl + Shift + Delete
3. Try incognito mode

### Issue 2: "Invalid credentials" only for some roll numbers
**Cause:** Those students not in database  
**Solution:**
```sql
-- Check which students exist
SELECT roll_number FROM "2ndecefs" ORDER BY roll_number;

-- If missing, re-run the setup SQL
-- Or manually insert:
INSERT INTO "2ndecefs" (roll_number, unique_code) 
VALUES ('160525735001', 'FSECE2026');
```

### Issue 3: "Table does not exist" error
**Cause:** SQL file not run in Neon yet  
**Solution:**
1. Open Neon Console → SQL Editor
2. Copy contents of `setup-2ndecefs-database.sql`
3. Run the SQL
4. Verify: `SELECT * FROM "2ndecefs";`

### Issue 4: is_active is false
**Cause:** Student deactivated  
**Solution:**
```sql
-- Activate student
UPDATE "2ndecefs" 
SET is_active = true 
WHERE roll_number = '160525735001';
```

### Issue 5: unique_code has extra spaces
**Cause:** Database import issue  
**Solution:**
```sql
-- Check for spaces
SELECT roll_number, 
       unique_code, 
       length(unique_code) as len 
FROM "2ndecefs" 
WHERE roll_number = '160525735001';

-- If len > 10, trim spaces
UPDATE "2ndecefs" 
SET unique_code = TRIM(unique_code);
```

---

## 🔐 Database Connection Issues

### Check Environment Variables

**In Vercel:**
1. Go to Project Settings → Environment Variables
2. Verify `NEON_DATABASE_URL` exists
3. Format: `postgresql://user:password@host/database?sslmode=require`
4. Redeploy after any changes

**In Local `.env`:**
```env
NEON_DATABASE_URL=postgresql://...your connection string...
```

### Test Connection in Neon:
```sql
-- Simple test query
SELECT current_database(), current_user, version();
```

---

## 🎯 Final Checklist

Before reporting the issue, verify:

- [ ] Vercel deployed latest code (commit `1ecafa2` or later)
- [ ] Browser cache cleared (Ctrl+Shift+Delete)
- [ ] Hard refresh done (Ctrl+Shift+R)
- [ ] Console open (F12) during login attempt
- [ ] Tried multiple roll numbers (001, 002, 301, 304)
- [ ] Tried code in different cases (FSECE2026, fsece2026)
- [ ] SQL file was run in Neon (`setup-2ndecefs-database.sql`)
- [ ] Tables exist in Neon (2ndecefs, 2ndecefsresults)
- [ ] Student data exists: `SELECT * FROM "2ndecefs";`
- [ ] Environment variables set correctly in Vercel

---

## 📸 Screenshots to Share (If Still Not Working)

1. **Console Error:**
   - F12 → Console tab
   - Screenshot of error messages

2. **Neon Data:**
   - Query: `SELECT * FROM "2ndecefs" WHERE roll_number = '160525735001';`
   - Screenshot of result

3. **Vercel Deployment:**
   - Deployments page showing latest commit hash

4. **Network Tab:**
   - F12 → Network tab
   - Find `/api/validate-student` request
   - Screenshot of:
     - Request Payload (what was sent)
     - Response (what came back)

---

## 🆘 Still Not Working?

Share these details:

1. **Exact error message** from Console
2. **Roll number and code** you tried
3. **Vercel deployment commit hash**
4. **Result of this query:**
```sql
SELECT * FROM "2ndecefs" 
WHERE roll_number = '160525735001';
```
5. **Network tab screenshot** of `/api/validate-student` request/response

---

## ✨ Expected Behavior After Fix

1. ✅ Login accepts code in any case (FSECE2026 or fsece2026)
2. ✅ All 13 roll numbers work (001-009, 301-304)
3. ✅ Exam loads with 20 questions
4. ✅ 25 marks total (not 5)
5. ✅ Results save to database after submission
6. ✅ No "Invalid credentials" error for valid students

---

**TL;DR:**
1. Wait for Vercel redeploy (~2 mins)
2. Clear browser cache
3. Try login with roll `160525735001` + code `FSECE2026`
4. Should work! If not, check Console (F12) for error details

**Latest code pushed:** Commit `1ecafa2` ✅
