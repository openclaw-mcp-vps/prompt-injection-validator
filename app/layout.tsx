import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Injection Validator — Test AI Prompts Against Injection Attacks',
  description: 'Analyze AI prompts for injection vulnerabilities. Get security scores, highlighted risks, and actionable fix suggestions. Built for AI developers and security teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ef95a276-ba79-4b56-9903-2408bcbff966"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
