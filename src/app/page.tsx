import { Heart, Target, TrendingUp, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { IconButton } from '@/components/ui/icon-button'
import { Navigation } from '@/components/navigation'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="flex justify-center mb-8">
          <div className="bg-primary/10 p-4 rounded-full">
            <Sparkles className="h-12 w-12 text-primary" />
          </div>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
          My Dream Life
        </h1>
        
        <p className="text-xl text-foreground/80 mb-12 max-w-2xl mx-auto">
          Transform your aspirations into achievements. Track your goals, build habits, 
          and create the life you&apos;ve always dreamed of.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            <Target className="mr-2 h-5 w-5" />
            Get Started
          </Button>
          <Button size="lg" variant="outline">
            <Heart className="mr-2 h-5 w-5" />
            Learn More
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-secondary p-8 rounded-lg text-left">
            <div className="bg-primary/10 p-3 rounded-lg w-fit mb-4">
              <Target className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-secondary-foreground mb-2">
              Goal Tracking
            </h3>
            <p className="text-secondary-foreground/80">
              Set and track your personal and professional goals with detailed progress monitoring.
            </p>
          </div>

          <div className="bg-secondary p-8 rounded-lg text-left">
            <div className="bg-accent/10 p-3 rounded-lg w-fit mb-4">
              <TrendingUp className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-xl font-semibold text-secondary-foreground mb-2">
              Progress Analytics
            </h3>
            <p className="text-secondary-foreground/80">
              Visualize your progress with beautiful charts and analytics to stay motivated.
            </p>
          </div>

          <div className="bg-secondary p-8 rounded-lg text-left">
            <div className="bg-primary/10 p-3 rounded-lg w-fit mb-4">
              <Heart className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-secondary-foreground mb-2">
              Lifestyle Design
            </h3>
            <p className="text-secondary-foreground/80">
              Design and live the lifestyle that aligns with your values and dreams.
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-16 flex justify-center gap-8">
          <IconButton 
            icon={Target} 
            variant="ghost" 
            className="hover:bg-primary/10 hover:text-primary"
          />
          <IconButton 
            icon={TrendingUp} 
            variant="ghost" 
            className="hover:bg-accent/10 hover:text-accent"
          />
          <IconButton 
            icon={Heart} 
            variant="ghost" 
            className="hover:bg-primary/10 hover:text-primary"
          />
        </div>
      </div>
    </div>
  )
}
