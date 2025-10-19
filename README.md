# Xylo Virtual Lab - Robotics Education Platform

A comprehensive Next.js 15 robotics education platform with AI-powered Arduino code generation, interactive lessons, Wokwi circuit simulation, and real-time collaboration features.

## ✨ Features

### 🎓 Interactive Learning
- **6 Structured Lessons** with step-by-step tutorials
- **Real Code Examples** that you can run and modify
- **Interactive Quizzes** to test your knowledge
- **Progress Tracking** to monitor your learning journey

### 🤖 AI-Powered Code Generation
- Generate Arduino code from natural language descriptions
- OpenAI GPT-4 integration for intelligent code suggestions
- Save projects to your personal library
- Copy or download code instantly

### ⚡ Circuit Simulation
- Embedded Wokwi simulator for real-time testing
- Full Arduino Uno environment
- Extensive component library
- No hardware required

### 👤 User Management
- Google OAuth authentication via Supabase
- Personal project management
- Profile customization
- Learning statistics and achievements

### 🎨 Premium UI/UX
- Beautiful glass-morphism design
- Dark/light theme support
- Responsive across all devices
- Smooth animations and transitions

## 🚀 Quick Start

### 1. Install Dependencies

```bash
pnpm install
# or
npm install
```

### 2. Set Up Environment

Create a `.env.local` file:

```bash
# Supabase (for auth and database)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# OpenAI (for code generation)
OPENAI_API_KEY=your_openai_api_key_here
```

See `ENV_SETUP.md` for detailed configuration instructions.

### 3. Set Up Database

1. Go to your Supabase SQL Editor
2. Run the `database-setup.sql` file
3. Configure Google OAuth (see `SUPABASE_SETUP.md`)

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📋 Complete Setup Guide

For comprehensive setup instructions, see:
- **`QUICK_START.md`** - Fast track setup
- **`COMPLETE_SETUP_GUIDE.md`** - Full configuration guide
- **`ENV_SETUP.md`** - Environment variables
- **`SUPABASE_SETUP.md`** - Database and auth setup

## 🗺️ Application Structure

### Main Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with feature overview |
| `/dashboard` | Main dashboard with tool shortcuts |
| `/lessons` | Browse all available lessons |
| `/lessons/[id]` | Individual lesson with content and quiz |
| `/code-generator` | AI-powered code generation tool |
| `/circuit-builder` | Wokwi circuit simulator |
| `/debug-view` | Debugging interface (demo) |
| `/profile` | User profile and project management |

### Key Components

- **Authentication**: Supabase Auth with Google OAuth
- **Database**: PostgreSQL with Row Level Security
- **AI Integration**: OpenAI GPT-4 for code generation
- **UI Library**: shadcn/ui built on Radix UI
- **Styling**: Tailwind CSS v4 with custom design system

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Authentication**: Supabase Auth
- **Database**: Supabase PostgreSQL
- **AI**: OpenAI GPT-4
- **Circuit Simulation**: Wokwi
- **Font**: Sora (Google Fonts)
- **Icons**: Lucide React
- **Notifications**: Sonner

## 📚 Available Lessons

1. **Getting Started with Arduino** (Beginner, 2 hours)
   - Arduino basics
   - Digital I/O
   - Serial communication

2. **LED Control & Patterns** (Beginner, 1.5 hours)
   - Basic LED blinking
   - PWM and fading
   - Pattern sequences

3. **Sensor Integration** (Intermediate, 3 hours)
   - Analog sensors
   - Temperature sensing
   - Motion detection

More lessons coming soon!

## 🔐 Security & Privacy

- Row Level Security (RLS) policies on all database tables
- User data isolated per account
- OAuth authentication via Supabase
- API keys stored securely in environment variables

## 🎯 Development

### Scripts

```bash
pnpm dev       # Development server
pnpm build     # Production build
pnpm start     # Production server
pnpm lint      # Run ESLint
```

### Project Structure

```
app/                    # Next.js app directory
  ├── api/             # API routes
  ├── lessons/         # Lesson pages
  ├── code-generator/  # Code generation tool
  ├── circuit-builder/ # Wokwi integration
  ├── dashboard/       # Main dashboard
  └── profile/         # User profile
components/            # Reusable UI components
contexts/              # React contexts (auth, etc.)
hooks/                 # Custom React hooks
lib/                   # Utility functions
public/                # Static assets
```

## 🐛 Troubleshooting

### Common Issues

**Code generator not working?**
- Check your `OPENAI_API_KEY` in `.env.local`
- Restart the development server
- Verify API key is valid

**Can't sign in?**
- Verify Supabase credentials are correct
- Check Google OAuth is configured
- Ensure redirect URLs match

**Database errors?**
- Run `database-setup.sql` in Supabase
- Check RLS policies are enabled
- Verify user authentication

See `QUICK_START.md` for more troubleshooting tips.

## 📖 Documentation

- `README.md` - This file
- `QUICK_START.md` - Fast setup guide
- `COMPLETE_SETUP_GUIDE.md` - Comprehensive setup
- `ENV_SETUP.md` - Environment configuration
- `SUPABASE_SETUP.md` - Database setup
- `database-setup.sql` - Database schema

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

---

**Built with ❤️ for robotics education** 