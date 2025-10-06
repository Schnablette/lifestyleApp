# My Dream Life

A modern lifestyle tracking application built with Next.js 15, TypeScript, and TailwindCSS. Transform your aspirations into achievements by tracking goals, building habits, and designing the life you've always dreamed of.

## 🚀 Features

- **Goal Tracking**: Set and monitor personal and professional goals
- **Progress Analytics**: Visualize your progress with beautiful charts
- **Lifestyle Design**: Design and live according to your values
- **Modern UI**: Clean, responsive design with TailwindCSS
- **Type Safety**: Full TypeScript support
- **Authentication**: Ready for Supabase integration

## 🛠 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS with Inter font
- **Icons**: Lucide React
- **Database**: Supabase (ready to configure)
- **Validation**: Zod
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Payments**: Stripe (ready to configure)

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── dashboard/         # Dashboard page
│   ├── auth/             # Authentication pages
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/           # Reusable UI components
│   └── ui/              # Base UI components
├── lib/                 # Utility libraries
│   ├── supabase.ts      # Supabase client configuration
│   └── utils.ts         # Utility functions
├── types/               # TypeScript type definitions
└── utils/               # Additional utilities
    └── validation.ts    # Zod validation schemas
```

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd lifestyleApp
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 🔧 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint for code quality

## 🗄️ Supabase Setup

The application is pre-configured to work with Supabase authentication. To set up your database:

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to your project dashboard → Settings → API
3. Copy your project URL and anon/public key
4. Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

5. The application will automatically connect to your Supabase instance.
6. Authentication is now fully functional with sign up, sign in, and sign out!

## 🎨 Design System

The application uses a carefully crafted design system with:

- **Colors**: Soft neutral background with teal accent colors
- **Typography**: Inter font family for clean, readable text
- **Components**: Reusable UI components with consistent styling
- **Responsive**: Mobile-first design that works on all devices

## 🔐 Authentication

Authentication is set up to work with Supabase Auth. The auth pages are located in `/app/auth/` and include:

- Sign in functionality
- Sign up functionality
- Password reset (coming soon)

## 💳 Payments

Stripe integration is ready for premium features. Configuration will be added when payment features are implemented.

## 📊 Analytics & Charts

Recharts is integrated for beautiful data visualization. Ready to display:

- Goal completion rates
- Progress over time
- Habit tracking data
- Lifestyle metrics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [TailwindCSS](https://tailwindcss.com/)
- Icons by [Lucide](https://lucide.dev/)
- Database by [Supabase](https://supabase.com/)

---

**Happy goal tracking! 🎯**
