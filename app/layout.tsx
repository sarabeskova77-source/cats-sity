import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Кошки в добрые руки',
  description: 'Найди своего пушистого друга',
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>
        <nav className="navbar">
          <div className="nav-container">
            <Link href="/" className="logo">
               Кошки в добрые руки
            </Link>
            <div className="nav-links">
              <Link href="/">Главная</Link>
              <Link href="/catalog">Каталог</Link>
              <Link href="/search">Поиск</Link>
              <Link href="/contacts">Контакты</Link>
              <Link href="/profile" className="btn-outline">Профиль</Link>
            </div>
          </div>
        </nav>

        {children}

        <footer className="footer">
          <p>© 2026 Кошки в добрые руки. Все права защищены.</p>
        </footer>
      </body>
    </html>
  );
}
