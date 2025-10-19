# Environment Setup

## Required Environment Variables

Create a `.env.local` file in the project root with the following variables:

```bash
# Supabase Configuration
# Get these from your Supabase project dashboard -> Settings -> API
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# OpenAI API Key
# Get this from https://platform.openai.com/api-keys
OPENAI_API_KEY=your_openai_api_key_here
```

## How to Create .env.local

### Option 1: Command Line
```bash
cat > .env.local << 'EOF'
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
OPENAI_API_KEY=your_openai_api_key_here
EOF
```

### Option 2: Text Editor
1. Create a new file named `.env.local` in the project root
2. Copy the variables above
3. Replace the placeholder values with your actual credentials

## Where to Get Credentials

### Supabase
1. Go to [supabase.com](https://supabase.com)
2. Navigate to your project
3. Go to **Settings** → **API**
4. Copy **Project URL** and **anon public** key

### OpenAI
1. Go to [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Create a new API key
3. Copy the key (starts with `sk-`)

## Verify Setup

After creating the file, restart your development server:
```bash
npm run dev
# or
pnpm dev
```

The app should now have access to all required services.

