# 🚀 Setup Instructions - Get Your App Running

## The Issue

The blinking gray box appears because your Supabase credentials aren't configured yet. The app needs these to enable authentication.

## Fix It in 3 Steps

### Step 1: Get Your Supabase Credentials

1. **Go to [supabase.com](https://supabase.com)** and sign in (or create a free account)

2. **Create a new project** (if you don't have one):
   - Click "New Project"
   - Choose a name (e.g., "xylo-robotics")
   - Set a database password (save it somewhere!)
   - Choose a region closest to you
   - Click "Create new project" and wait 2 minutes

3. **Get your API credentials:**
   - Go to **Settings** → **API** (in the left sidebar)
   - Copy these two values:
     - **Project URL** (looks like: `https://abcdefgh.supabase.co`)
     - **anon public** key (looks like: `eyJhbGciOi...` - very long string)

### Step 2: Set Up Your Database

1. **In your Supabase dashboard**, click **SQL Editor** (left sidebar)

2. **Click "New query"**

3. **Open this file in your project:** `database-setup.sql`

4. **Copy ALL the contents** and paste into the SQL Editor

5. **Click "Run"** (bottom right)

6. You should see "Success. No rows returned" - that's good!

### Step 3: Update Your `.env.local` File

1. **Open the file** `/Users/karangupta/Projects/robotics-education-app-main/.env.local`

2. **Replace the placeholder values:**

   ```bash
   # Replace these with YOUR actual values from Supabase
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-actual-key-here
   
   # OpenAI key (optional for now - needed for code generation)
   OPENAI_API_KEY=your_openai_api_key_here
   ```

3. **Save the file**

### Step 4: Restart Your Dev Server

```bash
# Stop your current server (Ctrl+C in terminal)
# Then restart it:
pnpm dev
```

**Now refresh your browser!** The blinking should stop and you'll see the "Sign in with Google" button.

---

## Optional: Set Up Google OAuth (for Sign-In)

To enable the actual Google sign-in button to work:

### 1. Configure Google Cloud Console

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a new project (or select existing)
3. Go to **APIs & Services** → **Credentials**
4. Click **Create Credentials** → **OAuth 2.0 Client ID**
5. If prompted, configure OAuth consent screen first
6. Application type: **Web application**
7. Add authorized redirect URI:
   ```
   https://your-project.supabase.co/auth/v1/callback
   ```
   (Replace `your-project` with your actual Supabase project URL)
8. Click **Create** and copy the **Client ID** and **Client Secret**

### 2. Configure Supabase

1. In Supabase dashboard, go to **Authentication** → **Providers**
2. Find **Google** and click to expand
3. Toggle **Enable sign in with Google**
4. Paste your **Client ID** and **Client Secret**
5. Click **Save**

---

## Quick Test

Once you've completed Steps 1-4 above:

1. ✅ The blinking should stop
2. ✅ You'll see "Sign in with Google" button
3. ✅ Clicking it will open Google OAuth (if you set up Step 5)
4. ✅ After signing in, you'll see your name in the navbar

---

## Troubleshooting

### Still seeing the blinking box?

**Check your browser console:**
1. Press F12 (or right-click → Inspect)
2. Go to the "Console" tab
3. Look for error messages

**Common errors:**

- ❌ `Supabase credentials are missing!`
  - **Fix:** Make sure you saved `.env.local` and restarted the dev server

- ❌ `Invalid API key`
  - **Fix:** Double-check you copied the full API key from Supabase

- ❌ `.env.local` not loading
  - **Fix:** Make sure the file is in the project root (not in a subfolder)
  - **Fix:** Make sure the file name is exactly `.env.local` (with the dot at the start)

### Need more help?

Check these files:
- `ENV_SETUP.md` - Detailed environment setup
- `QUICK_START.md` - Complete setup guide
- `SUPABASE_SETUP.md` - Supabase-specific instructions

---

## What You'll Be Able to Do

Once setup is complete:

✅ Sign in with Google
✅ Save projects to your account
✅ Track your learning progress
✅ Access your profile
✅ All features will work!

---

**Need OpenAI for code generation?**

Get an API key at [platform.openai.com/api-keys](https://platform.openai.com/api-keys) and add it to `.env.local`

---

**You've got this! 🚀**


