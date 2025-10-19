import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    // Check if OpenAI API key is configured
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
      console.error('OpenAI API key is not configured')
      return NextResponse.json(
        { error: 'OpenAI API key is not configured. Please add your API key to .env.local file.' },
        { status: 500 }
      )
    }

    const { prompt } = await request.json()

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: `You are an expert Arduino programmer. Generate clean, well-commented Arduino code based on the user's request. 
          
          Guidelines:
          - Always include proper setup() and loop() functions
          - Add helpful comments explaining the code
          - Use standard Arduino libraries when appropriate
          - Include error handling where relevant
          - Make the code ready to compile and upload
          - Focus on educational value and best practices
          
          Return only the Arduino code, no explanations outside the code comments.`
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 1000,
      temperature: 0.7,
    })

    const generatedCode = completion.choices[0]?.message?.content || ''

    return NextResponse.json({ code: generatedCode })
  } catch (error) {
    console.error('Error generating code:', error)
    
    // Provide more specific error messages
    let errorMessage = 'Failed to generate code'
    if (error instanceof Error) {
      if (error.message.includes('401')) {
        errorMessage = 'Invalid OpenAI API key. Please check your API key in .env.local'
      } else if (error.message.includes('429')) {
        errorMessage = 'Rate limit exceeded. Please try again later'
      } else if (error.message.includes('500')) {
        errorMessage = 'OpenAI service error. Please try again later'
      } else {
        errorMessage = error.message
      }
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    )
  }
} 