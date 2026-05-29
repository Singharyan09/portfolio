import type { Metadata } from 'next';
import { Cinzel } from 'next/font/google';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-cinzel',
});

export const metadata: Metadata = {
  title: "Aryan | Personal Portfolio",
  description: "Aryan is a prefinal-year B.Tech student and aspiring Software Developer.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cinzel.variable}>
      <body className="font-cinzel bg-slate-950">{children}</body>
    </html>
  );
}
