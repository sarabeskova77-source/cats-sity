'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

export default function ApplyPage() {
  const router = useRouter();
  const params = useParams();
  const catId = params.catId as string;

  const [user, setUser] = useState<any>(null);
  const [cat, setCat] = useState<any>(null);
  const [form, setForm] = useState({
    phone: '',
    address: '',
    comment: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (!stored) {
      router.push('/login');
      return;
    }
    setUser(JSON.parse(stored));

    fetch(`/api/cats/${catId}`)
      .then(res => res.json())
      .then(data => setCat(data))
      .catch(err => console.error(err));
  }, [catId, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = await fetch('/api/applications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: user.id,
        cat_id: parseInt(catId),
        ...form,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      setSuccess(true);
    } else {
      setError(data.error || 'Ошибка при подаче заявки');
    }

    setLoading(false);
  };

  if (!user || !cat) {
    return (
      <main className="form-container" style={{ textAlign: 'center' }}>
        <p>Загрузка...</p>
      </main>
    );
  }

  if (success) {
    return (
      <main className="form-container" style={{ textAlign: 'center' }}>
        <h1 style={{ color: '#d4647a', marginBottom: '20px' }}> Заявка отправлена!</h1>
        <p style={{ color: '#666', marginBottom: '20px', lineHeight: 1.6 }}>
          Спасибо, {user.name}! Ваша заявка на кошку <strong>{cat.name}</strong> принята на рассмотрение.
          Администратор свяжется с вами в ближайшее время.
        </p>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/catalog" className="btn-outline" style={{ textDecoration: 'none' }}>
            Вернуться в каталог
          </Link>
          <Link href="/profile" className="btn-primary" style={{ textDecoration: 'none' }}>
            В профиль
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="form-container" style={{ maxWidth: '600px' }}>
      <h1 style={{ color: '#d4647a', marginBottom: '10px' }}>Забрать домой</h1>
      <p style={{ color: '#888', marginBottom: '25px' }}>
        Вы подаёте заявку на кошку
      </p>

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
          <label>Ваше имя</label>
          <input
            type="text"
            value={user.name}
            disabled
            style={{ background: '#f5f5f5', color: '#888' }}
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={user.email}
            disabled
            style={{ background: '#f5f5f5', color: '#888' }}
          />
        </div>

        <div className="form-group">
          <label>Номер телефона *</label>
          <input
            type="tel"
            required
            placeholder="+7 (999) 123-45-67"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Адрес проживания *</label>
          <textarea
            required
            rows={2}
            placeholder="Город, улица, дом, квартира"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            style={{ width: '100%', padding: '12px 16px', border: '2px solid #ffe4ec', borderRadius: '12px', fontSize: '1rem', resize: 'vertical' }}
          />
        </div>

        <div className="form-group">
          <label>Комментарий (необязательно)</label>
          <textarea
            rows={3}
            placeholder="Расскажите о себе и условиях проживания..."
            value={form.comment}
            onChange={(e) => setForm({ ...form, comment: e.target.value })}
            style={{ width: '100%', padding: '12px 16px', border: '2px solid #ffe4ec', borderRadius: '12px', fontSize: '1rem', resize: 'vertical' }}
          />
        </div>

        <button type="submit" className="form-submit" disabled={loading}>
          {loading ? 'Отправка...' : 'Отправить заявку '}
        </button>
      </form>

      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <Link href={`/catalog/${catId}`} style={{ color: '#e8879a', textDecoration: 'none' }}>
          ← Вернуться к кошке
        </Link>
      </div>
    </main>
  );
}