import Navbar from "../components/Navbar.tsx"
import "./globals.css";
import Footer from "@/components/Footer";
export const metadata = {
  title: 'Kutla Bizimle',
  description: 'Doğum günü organizasyonları için profesyonel hizmetler sunuyoruz.',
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
