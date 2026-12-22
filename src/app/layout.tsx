import type { Metadata } from 'next';
import { Schibsted_Grotesk } from 'next/font/google';
import './globals.css';
import TopBar from './components/TopBar';
import { CartProvider } from './context/CartContext';

const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: { default: 'Akuno: game top-ups in Nepal', template: '%s | Akuno' },
  description: 'Robux, Blox Fruits, PUBG Mobile, Mobile Legends and Free Fire top-ups in NPR.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <CartProvider>
          <TopBar />
          <main>{children}</main>
          <footer className="footer">
            <p className="wrap">Akuno is an independent shop, not affiliated with the games or publishers listed here.</p>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
