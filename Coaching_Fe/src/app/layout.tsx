import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/context/AuthContext";
import { SiteSettingsProvider } from "@/context/SiteSettingsContext";
import PwaRegistry from "@/components/PwaRegistry";

export const metadata: Metadata = {
  title: "PCC - Subodh Sir | Online Coaching for Class 11th Physics & Math",
  description:
    "PCC by Subodh Sir - Best coaching for Class 11th Physics & Math in Ramnagar. Join our new batch starting 02/04/2026. Contact: 9934457741",
  keywords: "PCC, Subodh Sir, Physics coaching, Math coaching, Class 11, Ramnagar, online coaching",
  openGraph: {
    title: "PCC - Subodh Sir",
    description: "Best coaching for Class 11th Physics & Math",
    type: "website",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi" suppressHydrationWarning>
      <body>
        <PwaRegistry />
        <AuthProvider>
          <SiteSettingsProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <Toaster position="top-right" />
          </SiteSettingsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
