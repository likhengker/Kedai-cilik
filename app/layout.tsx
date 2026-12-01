import './globals.css'

export const metadata = {
  title: 'Kedai Cilik',
  description: 'Marketplace Gaming & Cyber',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
