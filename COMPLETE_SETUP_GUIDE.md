# Complete Supabase Setup Guide for Xylo Robotics App

## 🚀 **Step 1: Set Up Database Tables**

1. **Go to your Supabase Dashboard**
   - Visit [supabase.com](https://supabase.com)
   - Sign in and select your project

2. **Open SQL Editor**
   - Click on "SQL Editor" in the left sidebar
   - Click "New query"

3. **Run the Complete Database Setup**
   - Copy the entire contents of `database-setup.sql` file
   - Paste it into the SQL Editor
   - Click "Run" to execute

## 🔐 **Step 2: Configure Google OAuth**

### **A. Google Cloud Console Setup**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API:
   - Go to **APIs & Services** → **Library**
   - Search for "Google+ API" and enable it
4. Create OAuth credentials:
   - Go to **APIs & Services** → **Credentials**
   - Click **Create Credentials** → **OAuth 2.0 Client IDs**
   - Application type: **Web application**
   - Name: `Xylo Robotics App`
   - Authorized redirect URIs: `https://kmctlytkynoeknlitulh.supabase.co/auth/v1/callback`
   - Click **Create**
   - Copy the **Client ID** and **Client Secret**

### **B. Supabase OAuth Configuration**
1. In Supabase dashboard: **Authentication** → **Providers**
2. Find **Google** and click **Configure**
3. Toggle **Enable sign in with Google**
4. Enter your Google credentials:
   - **Client ID**: (from Google Cloud Console)
   - **Client Secret**: (from Google Cloud Console)
5. Click **Save**

## 🔧 **Step 3: Verify Environment Variables**

Make sure your `.env.local` file contains:
```bash
NEXT_PUBLIC_SUPABASE_URL=https://kmctlytkynoeknlitulh.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImttY3RseXRreW5vZWtubGl0dWxoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgwODIzMDIsImV4cCI6MjA3MzY1ODMwMn0.L8UBeLKXZKiXJwUtfpr0DvktjHPHr4HC90RGbl4Ty1M
OPENAI_API_KEY=your_openai_api_key_here
```

## 🧪 **Step 4: Test the Complete Setup**

1. **Restart your development server:**
   ```bash
   npm run dev
   ```

2. **Test Google OAuth:**
   - Go to `http://localhost:3000`
   - Click "Sign in with Google"
   - Complete the OAuth flow
   - You should be redirected back to the app

3. **Check Profile Creation:**
   - Go to `/profile` page
   - You should see your Google account information
   - Check browser console for debug logs

4. **Test Project Saving:**
   - Go to `/code-generator`
   - Generate some code
   - Click "Save Project"
   - Enter a project name and save
   - Go to `/profile` to see your saved project

## 🔍 **Step 5: Verify Database Data**

1. **Check Users Table:**
   - Supabase Dashboard → **Authentication** → **Users**
   - You should see your Google account

2. **Check Profiles Table:**
   - Supabase Dashboard → **Table Editor** → **profiles**
   - You should see your profile with name and avatar

3. **Check Projects Table:**
   - Supabase Dashboard → **Table Editor** → **projects**
   - You should see any projects you've saved

## 🐛 **Troubleshooting**

### **If Profile Doesn't Load:**
1. Check browser console for errors
2. Verify the database trigger is working
3. Check if the profile was created in the database
4. Try refreshing the page

### **If Google OAuth Fails:**
1. Verify redirect URL matches exactly
2. Check Google Cloud Console credentials
3. Ensure Google+ API is enabled
4. Check Supabase OAuth configuration

### **If Projects Don't Save:**
1. Check browser console for errors
2. Verify user is authenticated
3. Check database permissions
4. Verify the projects table exists

## ✅ **What Should Work After Setup:**

- ✅ **Google OAuth sign-in/sign-out**
- ✅ **Automatic profile creation** from Google data
- ✅ **Profile page shows real user data**
- ✅ **Project saving and loading**
- ✅ **User-specific data persistence**
- ✅ **Real-time data updates**

## 📊 **Database Schema Overview:**

- **`profiles`**: User profile information (name, email, avatar)
- **`projects`**: User's saved Arduino projects
- **`lesson_progress`**: User's learning progress
- **Row Level Security**: Ensures users only see their own data
- **Automatic triggers**: Create profiles when users sign up
- **Indexes**: Optimized for fast queries

Your app is now fully personalized with persistent user data!

