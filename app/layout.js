import { Inter, Playfair_Display } from 'next/font/google';
import "./globals.css";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import ClientLoader from "@/components/ClientLoader";

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '700', '900'],
  display: 'swap',
});

export const metadata = {
  title: "Emoticon Solutions",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased bg-[#0a0b10] text-[#e5e7eb]`}>
        <ClientLoader>{children}</ClientLoader>
      </body>
    </html>
  );
}