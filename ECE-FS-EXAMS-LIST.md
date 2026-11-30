# ISL Engineering College - ECE FS Exams List

## Overview
Online exam portal for ECE department Failed Subject (FS) exams with Neon PostgreSQL database.

---

## 📚 **Exam 1: 2nd Year ECE - FS Python Basics**

**Subject:** Foundation Skills Python Programming  
**Code:** `FS2026`  
**Students:** 13 students
- Roll Numbers: `160525735001` to `160525735009` (9 students)
- Roll Numbers: `160525735301` to `160525735304` (4 students)

**Tables:**
- Students: `ECEFS`
- Results: `ECEFSRESULT`

**Exam Details:**
- Total Questions Bank: 60 MCQs
- Questions per Exam: 20 (randomly selected)
- Max Marks: 25 (1.25 marks per question)
- Topics: 5 Units
  - Unit 1: Python Basics & Control Flow
  - Unit 2: Functions & Modules
  - Unit 3: NumPy Arrays
  - Unit 4: Matplotlib Visualization
  - Unit 5: Data Analysis with Pandas

**Files:**
- Questions: `fspython-questions.js`
- Database Setup: `setup-ecefs-database.sql`

---

## 📚 **Exam 2: 3rd Year ECE - FS Python for IoT**

**Subject:** Python for Embedded Hardware and IoT Prototyping  
**Code:** `FS2024`  
**Students:** 24 students
- Roll Numbers: `160524735001` to `160524735020` (20 students)
- Roll Numbers: `160524735301` to `160524735304` (4 students)

**Tables:**
- Students: `FSECESUPPLY`
- Results: `FSECESUPPLYRESULT`

**Exam Details:**
- Total Questions Bank: 50 MCQs
- Questions per Exam: 20 (randomly selected)
- Max Marks: 25 (1.25 marks per question)
- Topics: 5 Units
  - Unit 1: Python for Hardware Interfacing
  - Unit 2: MicroPython & Embedded Python Programming
  - Unit 3: Prototyping, Simulation, and Testing
  - Unit 4: IoT Systems (MQTT, REST APIs, WebSockets)
  - Unit 5: Mini Project (System Integration & Architecture)

**Files:**
- Questions: `pythoniot-questions.js`
- Database Setup: `setup-fsecesupply-database.sql`

---

## 🚀 **How to Use**

### **For Students:**

1. **Access Exam Portal:**
   - Production: https://mcq.isec.edu.in
   - Localhost: http://localhost:3000

2. **Login:**
   - Enter your **Roll Number** (e.g., `160525735001`)
   - Enter **Unique Code** (provided by instructor)
     - 2nd Year: `FS2026`
     - 3rd Year: `FS2024`

3. **Take Exam:**
   - Read instructions carefully
   - Answer 20 MCQs
   - Submit before time expires

### **For Administrators:**

#### **Localhost Testing:**
```bash
# Start server
npm start

# Server runs on http://localhost:3000
# API available at http://localhost:3000/api
```

#### **Database Setup:**
```bash
# For 2nd Year ECE (FS2026)
psql [CONNECTION_STRING] -f setup-ecefs-database.sql

# For 3rd Year ECE (FS2024)
psql [CONNECTION_STRING] -f setup-fsecesupply-database.sql
```

#### **Environment Variables (.env):**
```env
NEON_DATABASE_URL=postgresql://neondb_owner:PASSWORD@HOST/neondb?sslmode=require
DATABASE_URL=postgresql://neondb_owner:PASSWORD@HOST/neondb?sslmode=require
PORT=3000
NODE_ENV=development
```

#### **Vercel Deployment:**
- Push to GitHub main branch
- Vercel auto-deploys
- Check deployment at: https://vercel.com/dashboard

---

## 📊 **Database Schema**

### **Students Table Structure:**
```sql
CREATE TABLE "TABLENAME" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    unique_code VARCHAR(50) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified_at TIMESTAMP
);
```

### **Results Table Structure:**
```sql
CREATE TABLE "RESULTSTABLE" (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    correct_answers INTEGER NOT NULL,
    wrong_answers INTEGER NOT NULL,
    total_questions INTEGER DEFAULT 20,
    marks DECIMAL(5,2) NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    user_answers JSONB,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (roll_number) REFERENCES "TABLENAME"(roll_number)
);
```

---

## 🔧 **Tech Stack**

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Backend:** Node.js, Express.js
- **Database:** Neon PostgreSQL (Serverless)
- **Deployment:** Vercel
- **Libraries:**
  - `pg` - PostgreSQL client
  - `express` - Web framework
  - `cors` - Cross-origin resource sharing
  - `dotenv` - Environment configuration

---

## 📝 **API Endpoints**

### **1. Validate Student**
```http
POST /api/validate-student
Content-Type: application/json

{
  "rollNumber": "160525735001",
  "uniqueCode": "FS2026",
  "tableName": "ECEFS"
}
```

### **2. Save Results**
```http
POST /api/save-results
Content-Type: application/json

{
  "tableName": "ECEFSRESULT",
  "rollNumber": "160525735001",
  "correctAnswers": 15,
  "wrongAnswers": 5,
  "totalQuestions": 20,
  "marks": "18.75",
  "percentage": "75.00",
  "userAnswers": [...]
}
```

### **3. Check Submission**
```http
POST /api/check-submission
Content-Type: application/json

{
  "rollNumber": "160525735001",
  "resultsTable": "ECEFSRESULT"
}
```

### **4. Database Query (Testing)**
```http
POST /api/db-query
Content-Type: application/json

{
  "query": "SELECT * FROM \"ECEFS\" LIMIT 5",
  "params": []
}
```

---

## ✅ **Testing Checklist**

- [x] Database tables created successfully
- [x] Students can login with valid credentials
- [x] Invalid credentials are rejected
- [x] Random 20 questions displayed per exam
- [x] Results saved to database
- [x] Duplicate submission prevented
- [x] Localhost server working
- [ ] Vercel deployment working
- [ ] Frontend visible on production URL

---

## 🐛 **Known Issues**

1. **Neon Cold Start:** First connection after idle time may timeout (retries work)
2. **Vercel Static Files:** Frontend routing may need adjustment for Vercel deployment

---

## 📞 **Support**

For technical issues or questions, contact the development team.

**Repository:** https://github.com/ASIM7815/mcq  
**Last Updated:** November 30, 2026
