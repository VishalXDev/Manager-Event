import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Event Manager - Organize Your Schedule',
  description: 'A beautiful and intuitive event management application to help you organize, schedule, and manage your events with elegance and simplicity.',
  keywords: ['event manager', 'schedule', 'calendar', 'organization', 'productivity'],
  authors: [{ name: 'Event Manager Team' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#3b82f6',
  // Add external favicon
  icons: {
    icon: 'https://img.icons8.com/clouds/100/task.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {/* Navigation Header */}
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-sm">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Link href="/" className="flex items-center space-x-3 group">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4m-6 8h6m-6-4h6m2-8H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2z" />
                  </svg>
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    Event Manager
                  </h1>
                  <p className="text-xs text-gray-500 -mt-1">Organize your schedule</p>
                </div>
              </Link>

              {/* Navigation Links */}
              <div className="flex items-center space-x-1">
                <NavLink href="/" label="Home" />
                <NavLink href="/events" label="Events" />
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-50 border-t border-gray-200">
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-3 mb-4 md:mb-0">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4m-6 8h6m-6-4h6m2-8H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2z" />
                  </svg>
                </div>
                <span className="text-gray-600 text-sm font-medium">Event Manager</span>
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-500">
                <span>© 2025 Event Manager</span>
                <span className="hidden md:inline">•</span>
                <span className="flex items-center">
                  Made with{' '}
                  <svg className="w-4 h-4 text-red-500 mx-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                  {' '}for productivity by VishalXDwivedy
                </span>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}

// Navigation Link Component
function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300 font-medium text-sm relative group"
    >
      {label}
      <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-3/4 group-hover:left-1/8"></span>
    </Link>
  )
}