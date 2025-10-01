import './globals.css';

import type { Metadata } from 'next';
import { Inter, Source_Serif_4 } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const sourceSerif = Source_Serif_4({ subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: 'readoft.blog - Modern Blog Platform',
  description: 'Share your thoughts, stories, and ideas with the world',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${sourceSerif.variable}`}>{children}</body>
    </html>
  );
}
