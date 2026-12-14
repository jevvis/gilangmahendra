import type { Metadata } from 'next'
import { Caveat, Poppins } from 'next/font/google'
import './globals.css'

const huruf = Poppins({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--huruf' })
const tulis = Caveat({ subsets: ['latin'], weight: ['600', '700'], variable: '--tulis' })

export const metadata: Metadata = {
  title: 'Gilang Mahendra Satya Wibowo | PR & Marketing Communication',
  description: 'Portofolio Gilang Mahendra Satya Wibowo: Public Relations, Marketing Communication, dan manajemen acara.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${huruf.variable} ${tulis.variable}`}>{children}</body>
    </html>
  )
}
