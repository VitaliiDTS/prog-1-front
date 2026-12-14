import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ApiStatus } from "@/components/api-status";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Food Delivery",
  description: "Order food from restaurants in Lviv",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <footer className="mx-auto w-full max-w-5xl px-6 pb-8">
          <ApiStatus />
        </footer>
      </body>
    </html>
  );
}
