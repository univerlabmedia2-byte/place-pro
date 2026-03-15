import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '플레이스 랭크 - 네이버 지도 순위 검색',
  description: '네이버 지도에서 내 플레이스의 검색 순위를 실시간으로 확인하세요',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="gradient-mesh min-h-screen antialiased">{children}</body>
    </html>
  )
}
