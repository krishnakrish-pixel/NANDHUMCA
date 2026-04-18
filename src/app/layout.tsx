import { Inter } from "next/font/google";
import "../index.css";
import "../App.css";
import "../admin.css";
import { ShopProvider } from "../context/ShopContext";
import NavbarWrapper from "./components/NavbarWrapper";
import FooterWrapper from "./components/FooterWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Power House | Premium Watch E-Commerce",
  description: "Shop the finest collection of smart, formal, and sports watches.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ShopProvider>
          <div className="app">
            <NavbarWrapper />
            <main className="main-content">
              {children}
            </main>
            <FooterWrapper />
          </div>
        </ShopProvider>
      </body>
    </html>
  );
}
