import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Data Analytics Portfolio',
  description: 'Senior Data Analyst — Power BI, SQL, BigQuery, and Business Intelligence',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="noise-bg">{children}</body>
    </html>
  )
}
