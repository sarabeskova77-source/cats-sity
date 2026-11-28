'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'login', ...form }),
    });
    const data = await res.json();
    if (data.user) {
      localStorage.setItem('user', JSON.stringify(data.user));
      router.push('/profile');
    } else {
      setError(data.error || 'Неверный email или пароль');
    }
  };
  return (
    <main className="form-container">
      <h1>Вход</h1>
      {error && (
        <div style={{
          background: '#ffe0e0',
          color: '#d44',
          padding: '12px',
          borderRadius: '12px',
          marginBottom: '20px',
          textAlign: 'center'
        }}>
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label>Пароль</label>
          <input
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>
        <button type="submit" className="form-submit">Войти</button>
      </form>

      <div style={{ textAlign: 'center', marginTop: '20px', color: '#888' }}>
        Нет аккаунта?{' '}
        <Link href="/register" style={{ color: '#e8879a', fontWeight: 600, textDecoration: 'none' }}>
          Зарегистрироваться
        </Link>
      </div>
    </main>
  );
}
