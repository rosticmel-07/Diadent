import { Unbounded, Manrope } from 'next/font/google';
import './globals.css';

const display = Unbounded({ subsets: ['latin', 'cyrillic'], variable: '--f-display', display: 'swap' });
const body = Manrope({ subsets: ['latin', 'cyrillic'], weight: ['400', '500', '600', '700', '800'], variable: '--f-body' });

export const metadata = {
  title: 'Діадент — стоматологія у Вінниці · онлайн-запис',
  description: 'Концепт нового сайту клініки «Діадент»: онлайн-запис з вільними годинами, ціни «від», нагадування в Telegram.',
  robots: { index: false, follow: false },
};

export const viewport = { themeColor: '#22100b', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="uk" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
