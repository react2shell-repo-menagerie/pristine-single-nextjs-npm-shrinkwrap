import './globals.css'

export const metadata = {
  title: 'CVE-2025-66478 npm-shrinkwrap Test',
  description: 'Test application for npm-shrinkwrap.json precedence vulnerability scenario',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
