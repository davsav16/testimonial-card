import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import "./globals.css";
import LayoutContainer from "./components/LayoutContainer";

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Testimonial Card | GreatFrontEnd Projects",
  description:
    "This testimonial card was created to show what I am capable of doing as a senior frontend engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${notoSans.variable} h-full antialiased`}>
      <body>
        <LayoutContainer>{children}</LayoutContainer>
      </body>
    </html>
  );
}
