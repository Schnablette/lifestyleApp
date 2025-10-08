'use client'

import { useUser } from '@/lib/user-context'
import { Navigation } from '@/components/navigation'
import { ProtectedRoute } from '@/components/protected-route'
import { User } from 'lucide-react'

export default function DashboardPage() {
  const { user } = useUser()

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-8">
            <User className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">
              Dashboard
            </h1>
          </div>
          
          <div className="bg-secondary p-6 rounded-lg mb-8">
            <h2 className="text-xl font-semibold text-secondary-foreground mb-2">
              Welcome back, {user?.email}!
            </h2>
            <p className="text-secondary-foreground/80">
              You&apos;re logged in and ready to track your goals.
            </p>
          </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-secondary p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-secondary-foreground mb-2">
              Welcome to My Dream Life
            </h2>
            <p className="text-secondary-foreground/80">
              Your personal dashboard is coming soon!
            </p>
          </div>
          <div className="bg-primary/10 p-6 rounded-lg border border-primary/20">
            <h2 className="text-xl font-semibold text-primary mb-2">
              Quick Actions
            </h2>
            <p className="text-foreground/80">
              Manage your lifestyle goals here.
            </p>
          </div>
          <div className="bg-accent/10 p-6 rounded-lg border border-accent/20">
            <h2 className="text-xl font-semibold text-accent mb-2">
              Progress
            </h2>
            <p className="text-foreground/80">
              Track your journey to your dream life.
            </p>
          </div>
        </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
