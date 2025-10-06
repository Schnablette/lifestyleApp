// User types
export interface User {
  id: string
  email: string
  name?: string
  avatar_url?: string
  created_at: string
  updated_at: string
}

// Dashboard types
export interface DashboardStats {
  totalGoals: number
  completedGoals: number
  activeGoals: number
  streak: number
}

export interface Goal {
  id: string
  title: string
  description?: string
  category: string
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled'
  priority: 'low' | 'medium' | 'high'
  due_date?: string
  created_at: string
  updated_at: string
}

// Auth types
export interface AuthUser {
  id: string
  email: string
  user_metadata?: {
    name?: string
    avatar_url?: string
  }
}

export interface AuthError {
  message: string
  status?: number
}
