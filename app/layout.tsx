import type { Metadata } from "next";
import { Rethink_Sans, Mountains_of_Christmas } from "next/font/google";
import "./globals.css";

const rethinkSans = Rethink_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-rethink',
  display: 'swap',
});

// Display font for the Christmas theme (only used through .font-display)
const xmas = Mountains_of_Christmas({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-xmas',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Marketing Cloud User Group Quiz",
  description: "Live quiz for the Marketing Cloud User Group",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${rethinkSans.variable} ${xmas.variable}`}>
      <body className="antialiased font-rethink">
        {children}
      </body>
    </html>
  );
}
