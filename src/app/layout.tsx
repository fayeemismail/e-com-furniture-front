import type { Metadata } from "next";
import { brand } from "@/data/site-content";
import { StoreProvider } from "@/context/store-context";
import { BagDrawer } from "@/components/cart/bag-drawer";
import "./styles/globals.css";

export const metadata: Metadata = {
  title: brand.title,
  description: brand.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen overflow-x-hidden bg-[#f7f5ef] font-sans text-sm text-[#29281f] antialiased">
        <StoreProvider>
          {children}
          <BagDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
