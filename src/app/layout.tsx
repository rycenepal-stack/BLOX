import type { Metadata } from 'next';
import { Dela_Gothic_One, Onest } from 'next/font/google';
import './globals.css';
import TopBar from './components/TopBar';
import CartBar from './components/CartBar';
import { CartProvider } from './context/CartContext';

const display = Dela_Gothic_One({ weight: '400', subsets: ['latin'], variable: '--font-display' });
const body = Onest({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'BLOX: game top-ups in Nepal',
  description: 'Robux, Blox Fruits, PUBG Mobile, Mobile Legends and Free Fire top-ups in NPR.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <CartProvider>
          <TopBar />
          <main>{children}</main>
          <footer className="footer">BLOX is an independent shop, not affiliated with any game or publisher listed here.</footer>
          <CartBar />
        </CartProvider>
      </body>
    </html>
  );
}
