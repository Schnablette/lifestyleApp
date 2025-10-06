'use client'

import { LogOut } from 'lucide-react'
import { useUser } from '@/lib/user-context'
import { Button } from './button'

export function SignOutButton() {
  const { signOut } = useUser()

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  return (
    <Button
      onClick={handleSignOut}
      variant="ghost"
      size="sm"
      className="flex items-center gap-2 text-foreground/60 hover:text-foreground hover:bg-accent/10"
    >
      <LogOut className="h-4 w-4" />
      Sign Out
    </Button>
  )
}
