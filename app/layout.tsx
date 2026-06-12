import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import './globals.css';

export const metadata: Metadata = {
  title: 'HEALTHIYS — Healthy Lifestyle in a Single Platform',
  description:
    'A social networking site for sustaining health. Healthiys provides personalised nutritional consulting, fitness tracking, meal planning, and wellness services.',
  keywords: 'healthiys, nutrition, fitness, diet plan, weight loss, meal planner, personal trainer',
  openGraph: {
    title: 'HEALTHIYS',
    description: "Don't stop till you drop — Your complete health & wellness platform",
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Toaster position="top-center" reverseOrder={false} toastOptions={{ style: { background: '#ffffff', color: '#1E1B4B', border: '1px solid rgba(124, 58, 237, 0.2)', boxShadow: '0 8px 30px rgba(124,58,237,0.15)' } }} />
        {children}
      </body>
    </html>
  );
}
