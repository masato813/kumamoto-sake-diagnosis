import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: 'くまもと推し酒診断 - あなたの推し酒タイプを見つけよう',
  description: '10個の質問に答えて、熊本の歴史的偉人になぞらえた6つの推し酒タイプのいずれかに診断されます。あなたにぴったりの熊本県産酒を見つけましょう！',
  keywords: 'くまもと,推し酒,診断,熊本,お酒,日本酒,焼酎,ビール',
  authors: [{ name: 'くまもと推し酒診断' }],
  openGraph: {
    title: 'くまもと推し酒診断',
    description: 'あなたの推し酒タイプを見つけよう',
    type: 'website',
    locale: 'ja_JP',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'くまもと推し酒診断',
    description: 'あなたの推し酒タイプを見つけよう',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
          {children}
        </div>
      </body>
    </html>
  )
} 