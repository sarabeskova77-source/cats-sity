'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'register', ...form }),
    });
    const data = await res.json();
    if (data.user) {
      alert('Регистрация успешна! Теперь войдите.');
      router.push('/login');
    } else {
      setError(data.error || 'Ошибка регистрации');
    }
  };
  return (
    <main className="form-container">
      <h1>Регистрация</h1>
      {error && (
        <div style={{ background: '#ffe0e0', color: '#d44', padding: '12px', borderRadius: '12px', marginBottom: '20px', textAlign: 'center' }}>
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Имя</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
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
          <label>Телефон</label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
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
        <button type="submit" className="form-submit">Зарегистрироваться</button>
      </form>
      <div style={{ textAlign: 'center', marginTop: '20px', color: '#888' }}>
        Уже есть аккаунт?{' '}
        <Link href="/login" style={{ color: '#e8879a', fontWeight: 600, textDecoration: 'none' }}>
          Войти
        </Link>
      </div>
    </main>
  );
}
