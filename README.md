# 📝 Full Stack Exam Platform
## Telesom Academy - Exam Management System

A complete full-stack web application for conducting online exams with real-time progress tracking, timer functionality, and automatic grading.

**🚀 Ready for Railway Deployment** - See [RAILWAY_DEPLOYMENT.md](./RAILWAY_DEPLOYMENT.md) for deployment guide.

---

## 🚀 Features

- ✅ User Registration & Login (JWT Authentication)
- ✅ 40 Multiple Choice Questions (HTML5, CSS3, React.js, Node.js, MongoDB)
- ✅ Per-Question Timer (90 seconds each)
- ✅ Real-time Progress Tracking
- ✅ Score & Grade Calculation
- ✅ Beautiful & Professional UI
- ✅ Code Snippet Display
- ✅ Question Navigation
- ✅ Auto-submit on Time Expiry

---

## 📁 Project Structure

```
exam-platform/
├── backend/              # Node.js + Express API
│   ├── config/           # Database & JWT config
│   ├── controllers/      # Business logic
│   ├── middleware/       # Auth middleware
│   ├── routes/          # API routes
│   ├── scripts/         # Seed data script
│   └── server.js        # Entry point
│
├── frontend/            # React.js Application
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── pages/      # Page components
│   │   ├── services/   # API services
│   │   └── context/    # Auth context
│   └── package.json
│
└── database/            # SQL scripts
    └── schema.sql       # Database schema
```

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MySQL Server (running on localhost:3306)
- npm or yarn

### Step 1: Database Setup

1. **Create Database:**
   ```sql
   CREATE DATABASE exam_platform;
   ```

2. **Run Schema:**
   ```bash
   # In MySQL Workbench or command line
   mysql -u root -p exam_platform < database/schema.sql
   ```

   Or manually execute the SQL file: `database/schema.sql`

### Step 2: Backend Setup

1. **Navigate to backend:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment:**
   - The `.env` file is already configured with your settings
   - Verify database credentials if needed

4. **Seed Questions:**
   ```bash
   node scripts/seedQuestions.js
   ```

5. **Start server:**
   ```bash
   npm start
   ```

   Server will run on: `http://localhost:4700`

### Step 3: Frontend Setup

1. **Navigate to frontend:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

   App will run on: `http://localhost:4800`

---

## 📊 Database Configuration

**Connection Details:**
- Host: `127.0.0.1`
- Port: `3306`
- User: `root`
- Password: `Abc123@@`
- Database: `exam_platform`

---

## 🔐 API Endpoints

### Public Routes
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Protected Routes (Require JWT Token)
- `GET /api/questions` - Get all questions
- `GET /api/questions/:id` - Get question by ID
- `POST /api/answers/start` - Start exam session
- `POST /api/answers/submit` - Submit answer
- `GET /api/answers/progress/:sessionId` - Get progress
- `POST /api/answers/finish` - Submit exam

---

## 🎯 Usage

1. **Register/Login:**
   - Go to `http://localhost:4800`
   - Register with: Name, Mobile, Email, Password
   - Or login with existing credentials

2. **Take Exam:**
   - Click "Start Exam"
   - Answer each question (90 seconds per question)
   - Timer expires = unanswered (marked incorrect)
   - Click "Next" to submit answer and move forward
   - View progress in right sidebar

3. **Submit Exam:**
   - Answer all 40 questions
   - Click "Submit Exam" on last question
   - View results with grade and score

---

## 📝 Exam Details

- **Total Questions:** 40
- **Sections:**
  - HTML5 (8 questions)
  - CSS3 (8 questions)
  - React.js (10 questions)
  - Node.js & Express (7 questions)
  - MongoDB & Mongoose (7 questions)

- **Time Limit:** 90 seconds per question
- **Grading:**
  - A+: 90-100%
  - A: 80-89%
  - B+: 75-79%
  - B: 70-74%
  - C: 60-69%
  - F: Below 60%

---

## 🐛 Troubleshooting

### Database Connection Error
- Verify MySQL is running
- Check credentials in `.env`
- Ensure database `exam_platform` exists

### Port Already in Use
- Backend: Change `PORT` in `backend/.env`
- Frontend: Change port in `frontend/vite.config.js`

### Questions Not Loading
- Run seed script: `node backend/scripts/seedQuestions.js`
- Verify questions table has 40 rows

---

## 📦 Technologies Used

**Backend:**
- Node.js
- Express.js
- MySQL2
- JWT (jsonwebtoken)
- bcryptjs
- CORS

**Frontend:**
- React.js
- React Router
- Axios
- Vite

---

## 👨‍💻 Development

**Backend:**
```bash
cd backend
npm start        # Production
npm run dev      # Development (with watch)
```

**Frontend:**
```bash
cd frontend
npm run dev      # Development server
npm run build    # Production build
```

---

## 📄 License

Telesom Academy - Educational Use Only

---

## 🎓 Support

For issues or questions, contact your instructor.

**Good Luck with Your Exam! 🚀**
