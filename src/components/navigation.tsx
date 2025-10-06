'use client'

import Link from 'next/link'
import { useUser } from '@/lib/user-context'
import { Button } from './ui/button'
import { SignOutButton } from './ui/sign-out-button'
import { Sparkles, User } from 'lucide-react'

export function Navigation() {
  const { user, loading } = useUser()

  return (
    <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
            <Sparkles className="h-6 w-6" />
            <span className="font-semibold">My Dream Life</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            {loading ? (
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            ) : user ? (
              <>
                <Link 
                  href="/dashboard" 
                  className="text-foreground/60 hover:text-foreground transition-colors"
                >
                  Dashboard
                </Link>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-sm text-foreground/60">
                    <User className="h-4 w-4" />
                    <span>{user.email}</span>
                  </div>
                  <SignOutButton />
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/auth/sign-in">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/sign-up">
                  <Button size="sm">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
