import type { Metadata } from 'next';
import './globals.css';
import TopBar from './components/TopBar';
import { CartProvider } from './context/CartContext';

export const metadata: Metadata = {
  title: 'BLOX — Robux & Blox Fruits top up',
  description: 'Robux, Blox Fruits permanent fruits, gamepasses and skins in NPR.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <TopBar />
          <main className="page">{children}</main>
          <footer className="footer">BLOX is not affiliated with or endorsed by Roblox Corporation.</footer>
        </CartProvider>
      </body>
    </html>
  );
}
