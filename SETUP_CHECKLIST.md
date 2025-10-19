# ✅ Setup Checklist - Fix Your Sign-In Issue

Follow these steps **in order** to get Google sign-in working.

---

## Step 1: Set Up Database ✅

### Action:
1. Go to [supabase.com](https://supabase.com) and open your project
2. Click **SQL Editor** (left sidebar)
3. Click **New query**
4. Open `database-setup.sql` from your project folder
5. Copy **ALL 130 lines**
6. Paste into Supabase SQL Editor
7. Click **Run**

### ✅ Success Message:
```
Success. No rows returned
```

### ❌ If you see errors:
- Make sure you copied ALL the SQL
- If tables already exist, that's OK - the script handles it
- Copy any error messages and I'll help

---

## Step 2: Configure Google Cloud Console ✅

### Action:
1. Go to [console.cloud.google.com/apis/credentials](https://console.cloud.google.com/apis/credentials)
2. Find your OAuth 2.0 Client ID (or create one)
3. Click the **edit** icon (pencil)
4. Scroll to **Authorized redirect URIs**
5. Click **+ ADD URI** and add **BOTH** of these:

```
https://kmctlytkynoeknlitulh.supabase.co/auth/v1/callback
```

```
http://localhost:3000/auth/callback
```

6. Click **SAVE**
7. Copy your **Client ID** and **Client Secret**

### ✅ Verification:
- Both redirect URIs are added
- Client ID and Secret are copied

---

## Step 3: Configure Supabase Authentication ✅

### Action:
1. In Supabase dashboard, go to **Authentication** → **Providers**
2. Find **Google** and click to expand
3. Toggle **Enable sign in with Google** to **ON**
4. Paste your:
   - **Client ID** (from Google)
   - **Client Secret** (from Google)
5. Verify the **Callback URL** shows:
   ```
   https://kmctlytkynoeknlitulh.supabase.co/auth/v1/callback
   ```
6. Click **Save**

### ✅ Verification:
- Google provider is enabled
- Client ID and Secret are filled in
- Callback URL matches your Supabase URL

---

## Step 4: Test Sign-In ✅

### Action:
1. **Wait 1-2 minutes** for changes to propagate
2. Restart your dev server:
   ```bash
   # Stop server (Ctrl+C)
   pnpm dev
   ```
3. Refresh your browser
4. Click **"Sign in with Google"**
5. Choose your Google account
6. Grant permissions

### ✅ Success:
- You're redirected back to the app
- You see your name/email in the navbar
- You can access your profile

### ❌ Common Errors:

**"redirect_uri_mismatch"**
- Go back to Step 2
- Make sure BOTH URIs are added to Google Cloud Console
- Make sure they match exactly (including `/auth/v1/callback`)

**"No authentication code received"**
- Make sure you completed Step 3
- Verify Google provider is enabled in Supabase
- Check database was set up (Step 1)

**"Invalid API key"**
- Check your `.env.local` file has correct Supabase credentials
- Restart dev server after any `.env.local` changes

---

## Quick Reference

### Your Supabase URL:
```
https://kmctlytkynoeknlitulh.supabase.co
```

### Required Redirect URIs (in Google):
```
https://kmctlytkynoeknlitulh.supabase.co/auth/v1/callback
http://localhost:3000/auth/callback
```

### Where Things Go:

| Item | Where to Put It |
|------|----------------|
| Supabase URL & Key | `.env.local` file |
| Google Client ID & Secret | Supabase dashboard (Auth → Providers → Google) |
| Redirect URIs | Google Cloud Console (Credentials → OAuth 2.0) |
| Database SQL | Supabase SQL Editor |

---

## Still Having Issues?

### Check Console Errors:
1. Press **F12** in browser
2. Go to **Console** tab
3. Look for error messages
4. Share them with me

### Verify Setup:
```bash
# Check your environment file
cat .env.local

# Should show your actual Supabase URL and key (not placeholders)
```

### Test Database:
1. In Supabase, go to **Database** → **Tables**
2. You should see: `profiles`, `projects`, `lesson_progress`
3. If not, re-run Step 1

---

**Once all steps are complete, sign-in should work perfectly! 🎉**

