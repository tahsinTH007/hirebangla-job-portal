import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { AppProvider } from "./context/AppContext";
import Footer from "@/components/footer/footer";

export const metadata: Metadata = {
  title: "HireBangla – Jobs & Careers in Bangladesh",
  description:
    "Discover jobs, connect with employers, and advance your career with HireBangla, Bangladesh's trusted job portal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Navbar></Navbar>
            {children}
            <Footer></Footer>
          </ThemeProvider>
        </AppProvider>
      </body>
    </html>
  );
}
