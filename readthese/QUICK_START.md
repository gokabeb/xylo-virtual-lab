# Xylo Virtual Lab - Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies

```bash
pnpm install
# or
npm install
```

### 2. Set Up Environment Variables

Create a `.env.local` file in the project root:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# OpenAI API Key
OPENAI_API_KEY=your_openai_api_key_here
```

**Where to get credentials:**
- **Supabase**: [supabase.com](https://supabase.com) → Your Project → Settings → API
- **OpenAI**: [platform.openai.com/api-keys](https://platform.openai.com/api-keys)

### 3. Run the Development Server

```bash
pnpm dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📋 Full Setup Guide

### Setting Up Supabase Database

1. Go to your Supabase Dashboard
2. Open SQL Editor
3. Copy and run the contents of `database-setup.sql`
4. Configure Google OAuth (see `SUPABASE_SETUP.md` for details)

### Features Available After Setup

✅ **Working Features:**
- Google OAuth authentication
- AI-powered Arduino code generation
- Circuit simulation with Wokwi
- Project saving and management
- Interactive lessons with quizzes
- Debug view (demo mode)
- Profile management
- Dark/light theme

---

## 📚 Application Structure

### Main Pages

- **`/`** - Landing page with feature overview
- **`/dashboard`** - Main dashboard with quick access to tools
- **`/lessons`** - Browse 6 interactive Arduino lessons
- **`/lessons/[id]`** - Complete lesson with sections, code examples, and quizzes
- **`/code-generator`** - AI-powered Arduino code generation
- **`/circuit-builder`** - Wokwi circuit simulator
- **`/debug-view`** - Debugging interface (demo mode)
- **`/profile`** - User profile and project management

### Key Features

1. **AI Code Generation**
   - Powered by OpenAI GPT-4
   - Generate Arduino code from natural language
   - Save projects to database
   - Copy or download code

2. **Interactive Lessons**
   - 3 complete lessons (Getting Started, LED Control, Sensors)
   - Step-by-step tutorials
   - Runnable code examples
   - End-of-lesson quizzes
   - Progress tracking

3. **Circuit Simulation**
   - Embedded Wokwi simulator
   - Real Arduino Uno environment
   - Full component library

4. **User Management**
   - Google OAuth login
   - Profile customization
   - Project history
   - Learning stats

---

## 🔧 Development

### Available Scripts

```bash
pnpm dev       # Start development server
pnpm build     # Build for production
pnpm start     # Start production server
pnpm lint      # Run ESLint
```

### Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI**: React 19, TypeScript, Tailwind CSS v4
- **Components**: shadcn/ui (Radix UI)
- **Auth**: Supabase Auth
- **Database**: Supabase PostgreSQL
- **AI**: OpenAI GPT-4
- **Simulation**: Wokwi

---

## 📖 Documentation Files

- **`README.md`** - Project overview
- **`QUICK_START.md`** - This file
- **`ENV_SETUP.md`** - Environment variable setup
- **`SUPABASE_SETUP.md`** - Supabase configuration
- **`COMPLETE_SETUP_GUIDE.md`** - Comprehensive setup guide
- **`database-setup.sql`** - Database schema and policies

---

## 🐛 Troubleshooting

### Code Generator Not Working
- Verify `OPENAI_API_KEY` is set in `.env.local`
- Check API key is valid (starts with `sk-`)
- Restart development server after adding key

### Authentication Issues
- Verify Supabase URL and key are correct
- Check Google OAuth is configured in Supabase dashboard
- Ensure redirect URL matches your app URL

### Database Errors
- Run `database-setup.sql` in Supabase SQL Editor
- Check Row Level Security policies are enabled
- Verify user is authenticated

---

## 🎯 What's Next?

1. **Explore Lessons** - Start with Lesson 1 to learn Arduino basics
2. **Generate Code** - Try the AI code generator with prompts
3. **Build Circuits** - Use the circuit builder to simulate hardware
4. **Save Projects** - Sign in to save and manage your work

---

## 📞 Need Help?

- Check the documentation files listed above
- Review the code comments for implementation details
- Inspect browser console for error messages

---

**Happy Building! 🤖✨**

