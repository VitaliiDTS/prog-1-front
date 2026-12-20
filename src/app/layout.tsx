import type { Metadata, Viewport } from "next";
import { Onest, Unbounded } from "next/font/google";
import { CartConflictDialog } from "@/components/cart-conflict-dialog";
import { CartProvider } from "@/components/cart-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "cyrillic"],
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: {
    default: "Leleka · food delivery in Lviv",
    template: "%s · Leleka",
  },
  description: "Order food from Lviv restaurants and track it to your door.",
};

export const viewport: Viewport = {
  themeColor: "#fbf8f3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${onest.variable} ${unbounded.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <CartProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
          <CartConflictDialog />
        </CartProvider>
      </body>
    </html>
  );
}
