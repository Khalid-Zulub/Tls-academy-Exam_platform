# 🚀 Exam Instance System - Setup Guide

## ⚠️ IMPORTANT: Database Migration Required

If you already have the database set up, you need to run the migration script to add exam instances support.

### Step 1: Run Migration Script

**Option A: Using MySQL Workbench**
1. Open MySQL Workbench
2. Connect to your database
3. Open and execute: `database/migration_v2.sql`

**Option B: Using Command Line**
```bash
mysql -u root -p exam_platform < database/migration_v2.sql
```

**Option C: Fresh Install**
If starting fresh, use the new schema:
```bash
mysql -u root -p < database/schema_v2.sql
```

### Step 2: Create Default Exam Instance

After migration, create at least one exam instance:

```sql
INSERT INTO exam_instances (name, class_name, location, participants_count, pass_mark, is_active)
VALUES ('Full Stack Developer Exam', 'Full Stack Development', 'Telesom Academy', 0, 60, TRUE);
```

Or use the admin panel to create instances after logging in.

---

## 📋 What Changed

### Database Changes
- ✅ New `exam_instances` table
- ✅ `exam_sessions` now linked to `exam_instance_id`
- ✅ `answers` linked via sessions (automatically instance-specific)

### Backend Changes
- ✅ Exam instance CRUD API
- ✅ Instance-specific dashboard
- ✅ Logout functionality (terminates sessions, removes tokens)
- ✅ JWT token validation from database

### Frontend Changes
- ✅ Exam instance selection page for students
- ✅ Admin instance management (CRUD)
- ✅ Instance-specific dashboard
- ✅ Logout buttons on all pages
- ✅ Updated routing

---

## 🎯 New Features

### For Students:
1. **Login** → See active exam instances
2. **Select Instance** → Choose which exam to take
3. **Take Exam** → Exam is specific to that instance
4. **Logout** → Terminates session, removes token

### For Admin:
1. **Manage Instances** → Create/Edit/Delete exam instances
2. **Instance Dashboard** → View results for specific instance
3. **Multiple Active Instances** → Can have multiple exams running
4. **Logout** → Terminates all sessions

---

## 🔧 Testing the System

### 1. Create Admin User (if not exists)
```sql
-- Make sure user with ID=1 has:
-- email = 'abuyahya@telesom.com'
-- mobile = '634570101'
```

### 2. Create Exam Instance (via Admin Panel)
- Login as admin
- Go to "Manage Instances"
- Create a new instance

### 3. Test Student Flow
- Register/Login as regular user
- See active instances
- Select and take exam

---

## 📊 API Endpoints

### Exam Instances (Admin)
- `GET /api/exam-instances` - Get all instances
- `POST /api/exam-instances` - Create instance
- `PUT /api/exam-instances/:id` - Update instance
- `DELETE /api/exam-instances/:id` - Delete instance

### Exam Instances (Students)
- `GET /api/exam-instances/active` - Get active instances

### Dashboard (Instance-Specific)
- `GET /api/dashboard/stats?instanceId=X` - Get stats for instance
- `GET /api/dashboard/users?instanceId=X` - Get users for instance

### Auth
- `POST /api/auth/logout` - Logout (terminates sessions)

---

## ✅ Verification Checklist

- [ ] Migration script executed
- [ ] `exam_instances` table exists
- [ ] `exam_sessions.exam_instance_id` column exists
- [ ] At least one exam instance created
- [ ] Backend server restarted
- [ ] Frontend refreshed
- [ ] Can login as admin
- [ ] Can create exam instance
- [ ] Can login as student
- [ ] Can see active instances
- [ ] Can select and take exam
- [ ] Logout works

---

**All features implemented! The system now supports multiple exam instances with full CRUD operations! 🎉**
