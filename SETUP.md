# 🚀 Quick Setup Guide

## Step-by-Step Installation

### 1️⃣ Create MySQL Database

Open MySQL Workbench or command line and run:

```sql
CREATE DATABASE exam_platform;
```

Then execute the schema:
```bash
mysql -u root -p exam_platform < database/schema.sql
```

Or copy-paste the contents of `database/schema.sql` into MySQL Workbench.

---

### 2️⃣ Setup Backend

```bash
cd backend
npm install
node scripts/seedQuestions.js
npm start
```

**Backend will run on:** `http://localhost:4700`

---

### 3️⃣ Setup Frontend

Open a **NEW terminal window** (keep backend running):

```bash
cd frontend
npm install
npm run dev
```

**Frontend will run on:** `http://localhost:4800`

---

### 4️⃣ Access Application

Open browser and go to:
```
http://localhost:4800
```

---

## ✅ Verification Checklist

- [ ] MySQL database `exam_platform` created
- [ ] Database schema executed (5 tables created)
- [ ] Questions seeded (40 questions in database)
- [ ] Backend server running on port 4700
- [ ] Frontend server running on port 4800
- [ ] Can access `http://localhost:4800`

---

## 🧪 Test the Application

1. **Register a new user:**
   - Name: Test User
   - Mobile: 1234567890
   - Email: test@example.com
   - Password: test123

2. **Login and start exam**

3. **Answer questions and submit**

---

## 🐛 Common Issues

**Issue:** `Cannot connect to database`
- ✅ Check MySQL is running
- ✅ Verify password in `backend/.env` is correct: `Abc123@@`
- ✅ Ensure database `exam_platform` exists

**Issue:** `Port 4700 already in use`
- Change port in `backend/.env`: `PORT=4701`

**Issue:** `Port 4800 already in use`
- Change port in `frontend/vite.config.js`: `port: 4801`

**Issue:** `No questions found`
- Run: `node backend/scripts/seedQuestions.js`

---

## 📞 Need Help?

Check the main `README.md` for detailed documentation.
