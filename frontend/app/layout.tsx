import { Inter } from "next/font/google";
import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
  variable: "--font-inter",
});

export const metadata = {
  title: {
    default: "RadioFusion Global - Technology Solutions & Training",
    template: "%s | RadioFusion Global"
  },
  description: "Empowering businesses with innovative technology solutions and comprehensive training programs. Specializing in telecommunications, automation, and professional education.",
  keywords: ["technology solutions", "telecommunications", "automation", "training programs", "RadioFusion Global", "IT services"],
  authors: [{ name: "RadioFusion Global" }],
  creator: "RadioFusion Global",
  publisher: "RadioFusion Global",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://radiofusionglobal.com",
    siteName: "RadioFusion Global",
    title: "RadioFusion Global - Technology Solutions & Training",
    description: "Empowering businesses with innovative technology solutions and comprehensive training programs.",
    images: [
      {
        url: "/assets/images/home/banner.webp",
        width: 1200,
        height: 630,
        alt: "RadioFusion Global",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RadioFusion Global - Technology Solutions & Training",
    description: "Empowering businesses with innovative technology solutions and comprehensive training programs.",
    images: ["/assets/images/home/banner.webp"],
    creator: "@RadioFusionGlobal",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-linear-to-br from-neutral-50 via-white to-neutral-100">
        <Nav />
        <main id="main" className="relative">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
