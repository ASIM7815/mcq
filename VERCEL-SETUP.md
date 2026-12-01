# 🚀 Vercel Deployment Setup - CRITICAL STEPS

## ⚠️ MUST DO: Set Environment Variable in Vercel

Your API endpoints won't work without this!

---

## Step 1: Go to Vercel Dashboard

1. Open: https://vercel.com
2. Click on your project: **mcq** (or whatever your project name is)
3. Click **Settings** tab

---

## Step 2: Add Environment Variable

1. In Settings, click **Environment Variables** (left sidebar)
2. Click **Add New** button
3. Fill in:

**Name:** `NEON_DATABASE_URL`

**Value:**
```
postgresql://neondb_owner:npg_brkFjvyl0TW2@ep-late-union-bd6zxw2g-pooler.c-8.us-east-2.aws.neon.tech/neondb?sslmode=require
```

**Environment:** Select ALL (Production, Preview, Development)

4. Click **Save**

---

## Step 3: Redeploy

**IMPORTANT:** Environment variables only take effect after redeploy!

### Option A: Automatic Redeploy
1. Vercel will ask: "Redeploy to apply changes?"
2. Click **Redeploy**
3. Wait 2-3 minutes

### Option B: Manual Redeploy
1. Go to **Deployments** tab
2. Click on the latest deployment
3. Click **...** (three dots)
4. Click **Redeploy**
5. Confirm

---

## Step 4: Verify Deployment

1. Go to **Deployments** tab
2. Latest deployment should show:
   - ✅ Status: **Ready**
   - 📦 Commit: **1b67ae0** (or later)
   - ⏱️ Time: Recent (within last few minutes)

3. Click on the deployment
4. Check **Build Logs** - should be all green, no errors

---

## Step 5: Test the API Directly

Before testing the full exam, test just the API:

### Test 1: Validate Student API

Open in browser or use curl:
```
https://your-app.vercel.app/api/validate-student
```

**Method:** POST  
**Body:**
```json
{
  "rollNumber": "160525735001",
  "uniqueCode": "FSECE2026",
  "tableName": "2ndecefs"
}
```

**Expected Response:**
```json
{
  "success": true,
  "valid": true,
  "student": { ... }
}
```

---

## Step 6: Check Function Logs

If API still fails:

1. Go to Vercel project
2. Click **Logs** or **Monitoring** tab
3. Filter by: **Functions** or **Errors**
4. Look for `/api/validate-student` errors
5. Check the error message

Common errors:
- `NEON_DATABASE_URL is undefined` → Environment variable not set
- `Connection timeout` → Wrong connection string
- `sql.query is not a function` → Old code still deployed

---

## Troubleshooting

### Error: "NEON_DATABASE_URL is undefined"

**Solution:**
1. Go back to Step 2
2. Make sure variable name is EXACTLY: `NEON_DATABASE_URL` (case-sensitive!)
3. Make sure value has no extra spaces
4. Redeploy (Step 3)

### Error: "sql.query is not a function"

**Solution:**
1. Check latest deployment has commit `1b67ae0` or later
2. If not, trigger a new deployment:
   - Go to Deployments
   - Click Redeploy on latest
3. Or push a new commit to trigger auto-deploy

### Error: Still shows old error from screenshot

**Solution:**
1. **Clear browser cache completely:**
   - Ctrl + Shift + Delete
   - Select "All time"
   - Check "Cached images and files"
   - Clear data

2. **Hard refresh:**
   - Ctrl + Shift + R (or Ctrl + F5)

3. **Try incognito/private window**

4. **Check if you're on the right URL:**
   - Should be: `your-app.vercel.app`
   - Not: `localhost:3000`

---

## Quick Checklist

Before students use the exam:

- [ ] Environment variable `NEON_DATABASE_URL` added to Vercel
- [ ] All environments selected (Production, Preview, Development)
- [ ] Redeployed after adding variable
- [ ] Latest deployment shows commit `1b67ae0` or later
- [ ] Build logs show no errors
- [ ] API test returns valid response (Step 5)
- [ ] Browser cache cleared
- [ ] Tested login with real credentials

---

## Expected Result After Setup

When everything is correct:

### Browser Console (F12):
```
Validating with code: FSECE2026
✅ Validation successful
Starting exam...
20 questions loaded
Timer started: 30:00
```

### Network Tab:
```
validate-student: Status 200 OK
Response: { "success": true, "valid": true }
```

### No Errors:
- ❌ No "Failed to load resource" errors
- ❌ No "500 Internal Server Error"
- ❌ No "NEON_DATABASE_URL is undefined"

---

## Still Not Working?

### Share These Screenshots:

1. **Vercel Environment Variables page**
   - Shows `NEON_DATABASE_URL` is set

2. **Vercel Latest Deployment page**
   - Shows commit hash and status

3. **Vercel Function Logs** (if available)
   - Shows actual error from API

4. **Browser Network tab**
   - Response from `/api/validate-student`

5. **Browser Console tab**
   - Any error messages

---

## Connection String Reference

**Full connection string:**
```
postgresql://neondb_owner:npg_brkFjvyl0TW2@ep-late-union-bd6zxw2g-pooler.c-8.us-east-2.aws.neon.tech/neondb?sslmode=require
```

**Break down:**
- Username: `neondb_owner`
- Password: `npg_brkFjvyl0TW2`
- Host: `ep-late-union-bd6zxw2g-pooler.c-8.us-east-2.aws.neon.tech`
- Database: `neondb`
- SSL Mode: `require`

---

**Once Vercel is set up correctly, the exam will work immediately!** 🚀

No code changes needed - just the environment variable!
