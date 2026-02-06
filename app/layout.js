// app/layout.js
import './globals.css'

export const metadata = {
  title: process.env.NEXT_PUBLIC_APP_NAME || 'DSA Instructor',
  description: 'Interactive DSA instructor chatbot',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-bl from-slate-50 to-white text-slate-900">
        <div className="max-w-[1200px] mx-auto flex min-h-screen shadow-xl rounded-xl overflow-hidden">
          {children}
        </div>
      </body>
    </html>
  )
}
