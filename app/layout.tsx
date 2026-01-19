import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import PyodideLoader from "./pyodide-loader";

export const metadata: Metadata = {
  title: "Omar Aslai - Portfolio",
  description: "Personal portfolio and essays on data science, machine learning, and technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@300;400;600&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased min-h-screen">
        <PyodideLoader />
        <Navigation />
        <main className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24">
          {children}
        </main>
        <footer className="border-t border-gray-100 dark:border-gray-900 mt-32">
          <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-12 text-center text-xs text-gray-500 dark:text-gray-600">
            © {new Date().getFullYear()} Omar Aslai
          </div>
        </footer>
      </body>
    </html>
  );
}
