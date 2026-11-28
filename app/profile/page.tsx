'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: string;
  created_at: string;
}
export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (!stored) {
      router.push('/login');
      return;
    }
    const parsed = JSON.parse(stored);
    setUser(parsed);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };
  if (!user) {
    return (
      <main className="form-container" style={{ textAlign: 'center' }}>
        <p>Загрузка...</p>
      </main>
    );
  }
  return (
    <main className="form-container" style={{ maxWidth: '600px' }}>
      <h1>Мой профиль</h1>

      <div style={{ background: '#fff5f7', padding: '25px', borderRadius: '16px', marginBottom: '20px' }}>
        <div style={{ marginBottom: '15px' }}>
          <span style={{ color: '#aaa', fontSize: '0.85rem' }}>Имя</span>
          <p style={{ color: '#d4647a', fontWeight: 600, fontSize: '1.1rem' }}>{user.name}</p>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <span style={{ color: '#aaa', fontSize: '0.85rem' }}>Email</span>
          <p style={{ color: '#d4647a', fontWeight: 600 }}>{user.email}</p>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <span style={{ color: '#aaa', fontSize: '0.85rem' }}>Телефон</span>
          <p style={{ color: '#d4647a', fontWeight: 600 }}>{user.phone || 'Не указан'}</p>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <span style={{ color: '#aaa', fontSize: '0.85rem' }}>Роль</span>
          <p style={{ color: '#d4647a', fontWeight: 600 }}>
            {user.role === 'admin' ? ' Администратор' : ' Пользователь'}
          </p>
        </div>

      </div>

      <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        {user.role === 'admin' && (
          <Link href="/admin" className="btn-adopt" style={{ textDecoration: 'none', textAlign: 'center', flex: 1 }}>
            Админ-панель
          </Link>
        )}
        <button onClick={handleLogout} className="btn-outline" style={{ flex: 1, cursor: 'pointer', fontSize: '1rem' }}>
          Выйти
        </button>
      </div>
    </main>
  );
}
