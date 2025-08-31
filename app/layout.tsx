"use client";

import { GoogleOAuthProvider } from "@react-oauth/google";
import { Geist, Geist_Mono } from "next/font/google";
import { Montserrat } from "next/font/google";
import { usePathname } from "next/navigation";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ReduxProvider from "./providers/ReduxProvider";
import "./globals.css";
import { ToastContainer } from "react-toastify";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "600"] });
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const hideNavFooter =
    pathname?.startsWith("/auth/login") || pathname?.startsWith("/auth/signup");

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <GoogleOAuthProvider
          clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}
        >
          <ReduxProvider>
            {!hideNavFooter && <Navbar />}
            {children}
            {!hideNavFooter && (
              <div className={`${montserrat.className}`}>
                <Footer />
              </div>
            )}
            <ToastContainer
              position="top-right"
              autoClose={3000}
              hideProgressBar={false}
              newestOnTop={true}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
            />
          </ReduxProvider>
        </GoogleOAuthProvider>
      </body>
    </html>
  );
}
