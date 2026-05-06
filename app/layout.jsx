

import './globals.css';
import { Playfair_Display, Lato, Dancing_Script } from 'next/font/google';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FavoritesProvider } from '@/context/FavoritesContext';
import { ChatProvider } from '@/context/ChatContext';
import { CartProvider } from '@/context/CartContext';
import { ChatWidget } from '@/components/chatbot/ChatWidget';
import { FloatingChatButton } from '@/components/chatbot/FloatingChatButton';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const lato = Lato({
  variable: '--font-lato',
  subsets: ['latin'],
  weight: ['300', '400', '700'],
});

const dancing = Dancing_Script({
  variable: '--font-dancing',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata = {
  title: 'BeanScene - Your Perfect Cup, Delivered',
  description:
    'Order premium coffee online. Fresh daily, fast delivery, and authentic Pakistani flavors. Coffee drinks, beans, and equipment.',
  keywords: ['coffee', 'order online', 'delivery', 'coffee beans', 'Pakistani coffee', 'café'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${lato.variable} ${dancing.variable}`}
      >
        <FavoritesProvider>
          <CartProvider>
            <ChatProvider>
              <Navbar />
              <main className="min-h-screen">{children}</main>
              <Footer />
              <FloatingChatButton />
              <ChatWidget />
            </ChatProvider>
          </CartProvider>
        </FavoritesProvider>
      </body>
    </html>
  );
}
