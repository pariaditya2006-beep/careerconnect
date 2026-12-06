# CareerConnect — Full MERN Job & Internship Portal

A full-stack learning project with React, Express, MongoDB, JWT authentication and resume upload.

## Features
- Candidate, Employer and Admin roles
- Register/login with JWT
- Candidate profile and PDF resume upload
- Employer company profile
- Create, edit, delete and publish jobs
- Keyword, job type and location filters
- Candidate applications with duplicate-application protection
- Recruiter applicant list and status updates
- Candidate application tracking
- In-app notifications
- Admin user and job management

## 1. Requirements
Install Node.js LTS and create a MongoDB Atlas database (or use local MongoDB).

## 2. Configure backend
Open terminal in `backend`:
```bash
npm install
```
Copy `.env.example` to `.env` and set:
- `MONGO_URI` — your MongoDB connection string
- `JWT_SECRET` — a long random secret
- `CLIENT_URL` — `http://localhost:5173`

Start backend:
```bash
npm run dev
```
API runs at `http://localhost:5000`.

## 3. Configure frontend
Open a second terminal in `frontend`:
```bash
npm install
```
Copy `.env.example` to `.env` (default API URL is already localhost), then:
```bash
npm run dev
```
Open `http://localhost:5173`.

## 4. Create an admin
Register a normal account first. In MongoDB Atlas, open the `users` collection and change that account's `role` field to `admin`. Log out and log in again.

## 5. Test the workflow
1. Register as Candidate, complete profile and upload a PDF resume.
2. Register another account as Employer and create a company profile.
3. Post a job as Employer.
4. Log back in as Candidate, search and apply.
5. Log in as Employer and update the application status.
6. Log in as Candidate and check My Applications / Notifications.

## 6. GitHub
Create a repository, then from this folder:
```bash
git init
git add .
git commit -m "CareerConnect full MERN project"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## 7. Deployment notes
- Deploy backend to Render or another Node.js host.
- Set backend environment variables there.
- Set `CLIENT_URL` to your deployed frontend URL.
- Deploy frontend to Vercel and set `VITE_API_URL` to your deployed backend URL plus `/api`.
- For production resume storage, use a cloud file service (for example Cloudinary or S3). This starter stores uploaded PDFs in `backend/uploads`, which is suitable for local development but not persistent on many hosting services.

## Security / academic note
This is a functional educational starter, not a security-audited production system. Review and understand the code, change secrets, test all flows, and follow your institution's rules for AI-assisted work before submission.
"# careerconnect-" 
"# careerconnect-" 
