import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Topbar from "./compenent/Topbar"
import Navbar from "./compenent/Navbar";
import Footer from "./compenent/Footer";
import ClientProviders from "./compenent/ClientProviders";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "XELIEN FASHION SHOP",
  description: "FASHION SHOP TRENDING",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
      
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        
      >
        <ClientProviders>
          <Topbar />
          <Navbar />
          {children}
          <Footer />
        </ClientProviders>
      </body>
    </html>
  );
}
