import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import ClientLoader from "@/components/ClientLoader";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: "Emoticon Solutions",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* <Head>
        <link rel="icon" href="/svg/favicon.ico" sizes="any"/> 
      </Head> */}
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ClientLoader>{children}</ClientLoader>
      </body>
    </html>
  );
}
