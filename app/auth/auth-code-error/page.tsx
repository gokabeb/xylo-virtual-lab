"use client"
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { PremiumCard } from '@/components/premium-card'
import { PageLayout } from '@/components/page-layout'
import { Button } from '@/components/ui/button'
import { AlertCircle, ArrowLeft } from 'lucide-react'

export default function AuthCodeErrorPage() {
  const searchParams = useSearchParams()
  const error = searchParams.get('error')

  const getErrorMessage = (error: string | null) => {
    switch (error) {
      case 'no_code':
        return 'No authentication code received from Google.'
      case 'server_error':
        return 'Server error occurred during authentication.'
      default:
        return error || 'Unknown authentication error occurred.'
    }
  }

  return (
    <PageLayout>
      <div className="max-w-2xl mx-auto">
        <PremiumCard className="p-8 text-center" glow>
          <div className="w-16 h-16 mx-auto mb-6 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
            <AlertCircle className="h-8 w-8 text-red-600 dark:text-red-400" />
          </div>
          
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Authentication Error
          </h1>
          
          <p className="text-slate-600 dark:text-slate-400 mb-4 text-lg">
            {getErrorMessage(error)}
          </p>
          
          <p className="text-slate-500 dark:text-slate-500 mb-8 text-sm">
            This could be due to:
          </p>
          
          <ul className="text-left text-slate-600 dark:text-slate-400 mb-8 space-y-2">
            <li>• Google OAuth is not properly configured in Supabase</li>
            <li>• The redirect URL doesn't match your Supabase settings</li>
            <li>• Database tables haven't been created yet</li>
            <li>• The authentication request was cancelled</li>
          </ul>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            
            <Button asChild variant="outline">
              <Link href="/profile">
                Try Again
              </Link>
            </Button>
          </div>
        </PremiumCard>
      </div>
    </PageLayout>
  )
}
