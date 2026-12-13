# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Telesom Academy exam platform: a monorepo with an Express + MySQL API (`backend/`) and a React + Vite SPA (`frontend/`). Both use ES modules (`"type": "module"`). There is no test suite, linter, or TypeScript.

## Commands

```bash
# Backend (http://localhost:4700, health check at /api/health)
cd backend && npm install
npm run dev                         # node --watch server.js
npm start                           # production
node scripts/seedQuestions.js       # (re)seed the questions table

# Frontend (http://localhost:4800, port set in vite.config.js)
cd frontend && npm install
npm run dev
npm run build                       # outputs dist/
```

Database setup (MySQL 8):
- Fresh install: `mysql -u root -p < database/schema_v2.sql`, then `database/migration_v3_profile_image.sql` (adds `users.profile_image`).
- Upgrading a v1 DB: `migration_v2.sql`, then `migration_v3_profile_image.sql`.
- `schema.sql` is the obsolete v1 schema (no exam instances).
- At least one row in `exam_instances` is needed before students can take an exam (create it from the admin UI or with SQL; see SETUP_V2.md).

Both seed scripts wipe the `questions` table first. `seedQuestions.js` uses `DELETE` (cascades to `answers`); `seedQuestionsUpdated.js` uses `TRUNCATE` and also sets `time_limit`/`points` per question.

## Configuration

`backend/.env` (gitignored) is loaded explicitly by path in `server.js` and `config/database.js`. DB settings read `DB_*` first, then Railway's `MYSQL*` variables, then local defaults. Other vars: `PORT`, `JWT_SECRET`, `JWT_EXPIRE`, `FRONTEND_URL`, and `DB_ALLOW_PUBLIC_KEY_RETRIEVAL=true` (needed locally for MySQL 8 `caching_sha2_password` without TLS).

Frontend API base URL (`frontend/src/services/api.js`): `VITE_API_URL` if set; otherwise `http://localhost:4700/api` in dev and the hard-coded Railway production URL in builds.

CORS is currently hard-coded to allow all origins (`allowAllOrigins = true` in `server.js`). `FRONTEND_URL` is only used if that flag is turned off.

## Architecture

**Backend layering:** `routes/*.js` hold route definitions and middleware → `controllers/*.js` hold the logic and raw SQL through the shared `mysql2/promise` pool (`config/database.js`). There is no ORM or model layer. Responses follow the shape `{ success, message, ...data }`.

**Auth is stateful JWT:** login and register sign a token and insert it into `jwt_tokens`. The `authenticate` middleware rejects any token that is not in that table (and unexpired) before verifying the signature, so logout (`DELETE` from `jwt_tokens`) revokes the token immediately. Logout also marks the user's `in_progress` exam sessions as `expired`.

**Admin is identity-based, not role-based:** there is no role column. A user is admin only if `mobile === '634570101'` and `email === 'abuyahya@telesom.com'`. This check is duplicated in `backend/utils/adminCheck.js` (the `requireAdmin` middleware) and `frontend/src/context/AuthContext.jsx` (`isAdminUser`). Change both together.

**Exam flow (data model):** `exam_instances` (admin-created exam offerings with `is_active` and `pass_mark`) ← `exam_sessions` (one attempt per user per instance; status `in_progress | completed | expired`) ← `answers` (unique on `session_id, question_id`). `questions` is a single global bank shared by all instances, keyed by `question_number`. Answer submission updates the session's running counters. `submitExam` computes percentage and grade (A+ ≥90, A ≥80, B+ ≥75, B ≥70, C ≥60, else F). The grade thresholds are duplicated in `getSessionProgress` and `submitExam` in `answerController.js`.

**Frontend:** `AuthContext` keeps `token` and `user` in `localStorage`. The axios instance in `services/api.js` attaches the `Bearer` token and groups calls by resource (`authAPI`, `answersAPI`, `examInstancesAPI`, `dashboardAPI`, `questionsAPI`). Routing in `App.jsx` uses wrapper guards (`PublicRoute`, `PrivateRoute`, `AdminRoute`). After login, admins land on `/manage-instances` and students on `/exam-instances` → `/exam/:instanceId` → `/exam-result/:instanceId`. Authenticated pages render inside `LayoutTemplate`. Each question's timer uses `question.time_limit`, falling back to 90 seconds.

**Profile images** are resized on the client (`frontend/src/utils/profileImage.js`) and stored as data URLs in `users.profile_image` (MEDIUMTEXT). The JSON body limit is `1mb` for this reason.

## Deployment

Railway runs three services from this repo: MySQL, `backend` (root `backend/`, `npm start`), and `frontend` (root `frontend/`, built with `npm run build` and served with `npx serve -s dist -l $PORT`, per `frontend/railway.json`). See RAILWAY_DEPLOYMENT.md. Schema migrations and seeding are run by hand against the Railway DB.
