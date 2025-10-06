export default function AuthPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="max-w-md w-full bg-secondary p-8 rounded-lg">
        <h1 className="text-2xl font-bold text-secondary-foreground mb-6 text-center">
          Authentication
        </h1>
        <div className="space-y-4">
          <button className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors">
            Sign In
          </button>
          <button className="w-full bg-accent text-accent-foreground py-2 px-4 rounded-lg hover:bg-accent/90 transition-colors">
            Sign Up
          </button>
        </div>
        <p className="text-secondary-foreground/60 text-sm text-center mt-6">
          Authentication with Supabase coming soon!
        </p>
      </div>
    </div>
  )
}
