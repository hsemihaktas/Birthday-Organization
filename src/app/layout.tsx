import Navbar from "@/components/Navbar"
import "./globals.css";
import Footer from "@/components/Footer";
export const metadata = {
  title: 'KutlaBizimle - Doğum Günü Kutlamaları',
  description: 'Doğum günü kutlamalarınızı unutulmaz kılmak için buradayız! Profesyonel organizasyon, eğlenceli aktiviteler ve daha fazlası ile hayalinizdeki kutlamayı gerçekleştirin.',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
        </body>
    </html>
  )
}
