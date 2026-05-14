import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Content Compliance Scanner — GDPR, COPPA & Accessibility',
  description: 'Scan websites and content for GDPR, COPPA, and accessibility violations before publishing. Get detailed reports and actionable remediation suggestions.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="93e39469-4311-44ff-8a06-05f760feb4cc"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
