# Supabase Setup Guide

## 1. Create Supabase Account
1. Go to [supabase.com](https://supabase.com)
2. Sign up with your GitHub account
3. Create a new project

## 2. Get Your Credentials
1. Go to your project dashboard
2. Navigate to Settings > API
3. Copy your Project URL and anon public key

## 3. Set Up Google OAuth
1. Go to Authentication > Providers in your Supabase dashboard
2. Enable Google provider
3. Get your Google OAuth credentials from [Google Cloud Console](https://console.cloud.google.com/)
4. Add the credentials to Supabase

## 4. Create Environment Variables
Create a `.env.local` file in your project root:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# OpenAI API Key (existing)
OPENAI_API_KEY=your_openai_api_key_here
```

## 5. Set Up Database Tables

**IMPORTANT:** Run the complete `database-setup.sql` file in your Supabase SQL Editor.

### Steps:

1. In your Supabase dashboard, click **SQL Editor** (left sidebar)
2. Click **New query**
3. Open the `database-setup.sql` file from your project
4. Copy **ALL 130 lines** from that file
5. Paste into the SQL Editor
6. Click **Run** (bottom right)

✅ **You should see:** "Success. No rows returned"

### What This Creates:

**Tables:**
- `profiles` - User account information (linked to auth.users)
- `projects` - Arduino projects saved by users
- `lesson_progress` - User lesson completion and scores

**Security:**
- Row Level Security (RLS) policies on all tables
- Users can only access their own data
- Automatic profile creation when users sign up

**Performance:**
- Indexes on frequently queried columns
- Automatic `updated_at` timestamp updates

**Important Features:**
- ✅ `IF NOT EXISTS` checks (safe to re-run)
- ✅ `DROP POLICY IF EXISTS` (safe to re-run)  
- ✅ UNIQUE constraint on lesson progress
- ✅ COALESCE for Google OAuth data handling
- ✅ Triggers for automatic profile creation
- ✅ Triggers for updated_at timestamps

### Why Use database-setup.sql?

The `database-setup.sql` file is the complete, production-ready version with:
- Better error handling
- Performance optimizations
- Proper Google OAuth integration
- Safe re-execution (won't duplicate data)

## 6. Test the Setup
1. Run `npm run dev`
2. Go to your app
3. Click "Sign in with Google"
4. Complete the OAuth flow
5. Check your profile page

## 7. Google OAuth Setup

### A. Set Up Google Cloud Console

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Go to **APIs & Services** → **Credentials**
4. Click **Create Credentials** → **OAuth 2.0 Client ID**
5. If prompted, configure **OAuth consent screen** first:
   - User Type: External
   - Add your email as a test user
6. Application type: **Web application**
7. Add **both** authorized redirect URIs:
   ```
   https://kmctlytkynoeknlitulh.supabase.co/auth/v1/callback
   http://localhost:3000/auth/callback
   ```
8. Click **Create**
9. Copy the **Client ID** and **Client Secret**

### B. Configure Supabase

1. In your Supabase dashboard, go to **Authentication** → **Providers**
2. Find **Google** and expand it
3. Toggle **Enable sign in with Google** to ON
4. Paste your **Client ID** and **Client Secret** from Google
5. The **Callback URL** should show:
   ```
   https://kmctlytkynoeknlitulh.supabase.co/auth/v1/callback
   ```
6. Click **Save**

### C. Important Notes

- The redirect URI MUST match exactly between Google and Supabase
- Must include `/auth/v1/callback` (not just `/auth/callback`)
- Wait 1-2 minutes after saving for changes to propagate
- If you get "redirect_uri_mismatch" error, double-check the URIs match

## Troubleshooting
- Make sure your environment variables are correct
- Check that Google OAuth is properly configured
- Verify database tables are created
- Check browser console for errors
