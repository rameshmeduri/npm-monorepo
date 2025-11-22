import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Navbar, NavbarInner, NavbarBrand, NavbarNav, NavbarItem, Footer, FooterInner, FooterNote } from "@spgi/spgi-ui/server";

export const metadata: Metadata = {
  title: "UI Demo",
  description: "Demo app for UI design system",
  icons: {
    icon: "/react.svg",
    shortcut: "/react.svg",
    apple: "/react.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const logoSrc = `${basePath}/react.svg`;
  return (
    <html lang="en">
      <body>
        <Navbar elevated>
          <NavbarInner>
            <NavbarBrand>
              <Link href="/" className="flex items-center gap-2 hover:opacity-80">
                <img src={logoSrc} alt="" width={28} height={28} />
                <span>App</span>
              </Link>
            </NavbarBrand>
            <NavbarNav>
              <NavbarItem>
                <Link href="/" className="hover:underline">Home</Link>
              </NavbarItem>
            </NavbarNav>
          </NavbarInner>
        </Navbar>
        {children}
        
      </body>
    </html>
  );
}
