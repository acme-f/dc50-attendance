# DC_50 Attendance App — Setup Guide

A simple web app: admin generates a weekly QR code, students scan it and
enter their SAP code, attendance is recorded automatically. Works from any
phone with internet — no shared network or app install needed.

## What you'll create (all free)

1. A Supabase project (the database)
2. A GitHub repo (where the code lives)
3. A Vercel project (hosts the app and gives you a public link)

---

## Step 1 — Create the database (Supabase)

1. Go to https://supabase.com and sign up (free).
2. Click "New project". Name it `dc50-attendance`, set a database password (save it somewhere), choose any region, click Create.
3. Once it's ready, open the **SQL Editor** (left sidebar) → New query.
4. Open the file `supabase_schema.sql` from this project, copy all of it, paste into the SQL editor, click **Run**.
5. Go to **Project Settings → API**. You'll need two values later:
   - `Project URL` (this is `SUPABASE_URL`)
   - `service_role` key, under "Project API keys" (this is `SUPABASE_SERVICE_ROLE_KEY`) — keep this secret, never share it publicly.

## Step 2 — Put the code on GitHub

1. Go to https://github.com and sign up if you don't have an account.
2. Click "New repository", name it `dc50-attendance`, keep it Private, click Create.
3. On your computer, open a terminal inside this project folder and run:
   ```
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/dc50-attendance.git
   git push -u origin main
   ```
   (Replace YOUR-USERNAME. If you don't have git installed, GitHub also lets you drag-and-drop upload the folder via "Add file → Upload files" in the browser.)

## Step 3 — Deploy on Vercel

1. Go to https://vercel.com and sign up using your GitHub account.
2. Click "Add New… → Project", select your `dc50-attendance` repo, click Import.
3. Before deploying, open **Environment Variables** and add:
   - `SUPABASE_URL` = (from Step 1)
   - `SUPABASE_SERVICE_ROLE_KEY` = (from Step 1)
   - `ADMIN_PASSWORD` = a password you choose for the admin dashboard
4. Click **Deploy**. After ~1 minute you'll get a live URL like:
   `https://dc50-attendance.vercel.app`

That's it — this URL works on any phone, anywhere, no setup needed by students.

## Step 4 — Using it weekly

1. Go to `https://dc50-attendance.vercel.app/admin`, log in with your admin password.
2. Type a week label (e.g. "Week 5 - 30 Jun 2026") and click **Generate QR**.
3. Project/display that QR code in class (screen, printout, or projector).
4. Students scan it with their phone camera → it opens the attendance page → they type their SAP code → submit. Each SAP code can only mark attendance once per session.
5. Click **Close** on that session once class ends, so the QR can't be reused later.
6. Scroll down on the same admin page to see total presence per week and the full list of records (copy the table into Excel for your own records).

Students can check their own history any time at:
`https://dc50-attendance.vercel.app/student`

## Notes / things you can change later

- Admin login here is a single shared password (set via `ADMIN_PASSWORD`). Fine for one instructor; if multiple admins need separate accounts, that's an easy upgrade later (Supabase Auth).
- To add a CSV/Excel "Export" button instead of copy-pasting the table, that's also a small addition — just ask and it can be built in.
- Local testing before deploying: run `npm install` then `npm run dev`, after creating a `.env.local` file (copy `.env.example` and fill in real values).
