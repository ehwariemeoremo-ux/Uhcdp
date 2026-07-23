# UTCDP — Uherevie Trust Community Development Project Platform

A role-based project approval and tracking system:
**Admin → BOT Chairman, CMC, PMU, EMC Secretary, EMC Finance & Legal, BOT Auditor.**

The Admin creates a login (email + password) for every board member. Each person
logs in and sees only their own role's dashboard.

## What you need first (free accounts)

1. A **Supabase** account — https://supabase.com (free tier is enough to start)
2. A **Netlify** account — https://netlify.com (free tier is enough to start)
3. A **GitHub** account, to hold the code so Netlify can deploy it

## Step 1 — Create your Supabase project

1. Go to supabase.com → New Project. Pick any name/password/region.
2. Once it's ready, open **SQL Editor** → New query.
3. Copy everything from `supabase/schema.sql` in this folder, paste it in, and click **Run**.
   This creates all the tables (projects, milestones, documents, etc.) and security rules.
4. Go to **Project Settings → API**. You'll need three values for later:
   - **Project URL**
   - **anon public key**
   - **service_role key** (click "reveal" — keep this one secret, never share it)

## Step 2 — Create the very first Admin account

Since the Admin account creates everyone else, you make the first one by hand:

1. In Supabase, go to **Authentication → Users → Add user**. Enter your email and a password. Confirm the email automatically.
2. Go to **Table Editor → profiles → Insert row**. Fill in:
   - `id`: copy the user ID from the user you just created
   - `email`: same email
   - `full_name`: your name
   - `role`: `ADMIN`
3. That's it — this is now your Admin login.

## Step 3 — Put the code on GitHub

1. Create a new empty repository on GitHub.
2. Upload/push everything in this folder to that repository.

## Step 4 — Deploy to Netlify

1. In Netlify: **Add new site → Import an existing project → GitHub** → pick your repo.
2. Build settings should auto-fill from `netlify.toml` (build command `npm run build`, publish folder `dist`). Leave them as is.
3. Before deploying, go to **Site configuration → Environment variables** and add:
   - `VITE_SUPABASE_URL` → your Project URL
   - `VITE_SUPABASE_ANON_KEY` → your anon public key
   - `SUPABASE_URL` → your Project URL (same as above)
   - `SUPABASE_SERVICE_ROLE_KEY` → your service_role key (keep this private — it's only used by the server-side function, never sent to the browser)
4. Click **Deploy site**.

## Step 5 — Log in

Once deployed, open the Netlify URL, log in with the Admin email/password you created in
Step 2, and start creating logins for the Chairman, CMC, PMU, and the rest of the board
from the **Admin → Account Management** screen. Give each person their email and
temporary password directly.

## Running it on your own computer first (optional but recommended)

If you want to test everything before deploying:

```bash
npm install
cp .env.example .env
# fill in .env with your Supabase Project URL and anon key
npm run dev
```

This runs the app at `http://localhost:5173`. Note: the Admin's "Create Login" button
calls a Netlify Function, which won't run with `npm run dev` alone — for that, install
the Netlify CLI (`npm install -g netlify-cli`) and run `netlify dev` instead, after also
setting `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in your `.env`.

## What's already built

- Full login system (real email + password, securely handled by Supabase)
- Admin dashboard to create/list accounts for every role
- Each role's dashboard, matching the flow from your original guide:
  CMC proposes → PMU adds technical details, milestones (must total 100%) and documents →
  EMC Secretary reviews and forwards → EMC Finance allocates funds → EMC Legal adds
  compliance records → EMC Secretary does final review → BOT Chairman gives final
  approval → PMU tracks execution milestone-by-milestone → project marked Completed →
  BOT Auditor can review any project and raise red flags
- A full traceability log on every project, recording every action by every role

## Reasonable next steps once this is live

- Real file uploads for documents (currently just records a name/description — add
  Supabase Storage for actual file attachments)
- Email notifications when a project moves to your stage
- Password reset flow for board members
- Tightening the database security rules per exact role/status (the current rules are
  intentionally permissive so nothing blocks you while testing — lock these down before
  handling real funds)
