'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Cat {
  id: number;
  name: string;
  breed: string;
  age: number;
  gender: string;
  color: string;
  description: string;
  image_url: string;
  status: string;
}
interface User {
  id: number;
  role: string;
}
export default function AdminPage() {
  const router = useRouter();
  const [cats, setCats] = useState<Cat[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editCat, setEditCat] = useState<Cat | null>(null);
  const [form, setForm] = useState({
    name: '',
    breed: '',
    age: '',
    gender: 'Девочка',
    color: '',
    description: '',
    image_url: '',
    status: 'available',
  });
  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (!stored) {
      router.push('/login');
      return;
    }
    const user: User = JSON.parse(stored);
    if (user.role !== 'admin') {
      router.push('/');
      return;
    }
    loadCats();
  }, [router]);

  const loadCats = async () => {
    const res = await fetch('/api/cats/admin');
    const data = await res.json();
    setCats(data);
  };

  const resetForm = () => {
    setForm({
      name: '',
      breed: '',
      age: '',
      gender: 'Девочка',
      color: '',
      description: '',
      image_url: '',
      status: 'available',
    });
    setEditCat(null);
    setShowForm(false);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/cats/admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        age: parseInt(form.age),
      }),
    });
    if (res.ok) {
      resetForm();
      loadCats();
    }
  };

  const handleEdit = (cat: Cat) => {
    setEditCat(cat);
    setForm({
      name: cat.name,
      breed: cat.breed,
      age: cat.age.toString(),
      gender: cat.gender,
      color: cat.color || '',
      description: cat.description,
      image_url: cat.image_url || '',
      status: cat.status || 'available',
    });
    setShowForm(true);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editCat) return;
    console.log('Отправляем на обновление:', {id: editCat.id, ...form});

    const res = await fetch('/api/cats/admin', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: editCat.id,
        ...form,
        age: parseInt(form.age),
      }),
    });
    const data = await res.json();
    console.log('Ответ от сервера:', data);

    if (res.ok) {
      resetForm();
      loadCats();
      alert('Котик обновлен!');
    }
    else{
        alert('Ошибка: ' + data.error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Удалить эту кошечку?')) return;
    const res = await fetch(`/api/cats/admin?id=${id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      loadCats();
    }
  };

  return (
    <main className="catalog-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '15px' }}>
        <h1 className="catalog-title" style={{ margin: 0 }}> Админ-панель</h1>
        <div style={{ display: 'flex', gap: '15px' }}>
          <Link href="/profile" className="btn-outline" style={{ textDecoration: 'none' }}>
            ← Профиль
          </Link>
          <Link href="/admin/applications" className="btn-outline" style={{ textDecoration: 'none' }}>
             Заявки
          </Link>
          <button
            onClick={() => {
              resetForm();
              setShowForm(!showForm);
            }}
            className="btn-primary"
            style={{ border: 'none', cursor: 'pointer', fontSize: '1rem' }}
          >
            {showForm ? 'Отмена' : '+ Добавить кошку'}
          </button>
        </div>
      </div>
      {showForm && (
        <div className="form-container" style={{ margin: '0 auto 40px', maxWidth: '600px' }}>
          <h2 style={{ color: '#d4647a', marginBottom: '20px' }}>
            {editCat ? 'Редактировать кошечку' : ' Новая кошечка'}
          </h2>
          <form onSubmit={editCat ? handleUpdate : handleAdd}>
            <div className="form-group">
              <label>Имя *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Порода *</label>
              <input
                type="text"
                required
                value={form.breed}
                onChange={(e) => setForm({ ...form, breed: e.target.value })}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div className="form-group">
                <label>Возраст *</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Пол *</label>
                <select
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}
                  style={{ width: '100%', padding: '12px 16px', border: '2px solid #ffe4ec', borderRadius: '12px', fontSize: '1rem', background: 'white' }}
                >
                  <option>Девочка</option>
                  <option>Мальчик</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Окрас </label>
              <input
                type="text"
                value={form.color}
                onChange={(e) => setForm({ ...form, color: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Ссылка на картинку из интернета *</label>
              <input
                type="url"
                required
                value={form.image_url}
                onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                placeholder="https://example.com/cat.jpg"
              />
              <small style={{ color: '#aaa', fontSize: '0.8rem', marginTop: '5px', display: 'block' }}>
                 ПКМ на картинке → Копировать адрес изображения
              </small>
            </div>
            <div className="form-group">
              <label>Описание *</label>
              <textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                style={{ width: '100%', padding: '12px 16px', border: '2px solid #ffe4ec', borderRadius: '12px', fontSize: '1rem', resize: 'vertical' }}
              />
            </div>
            <button type="submit" className="form-submit">
              {editCat ? 'Сохранить изменения' : 'Добавить кошечку '}
            </button>
          </form>
        </div>
      )}
      <h2 style={{ color: '#d4647a', marginBottom: '20px' }}>Все кошки ({cats.length})</h2>
      <div className="cats-grid">
        {cats.map((cat) => (
          <div key={cat.id} className="cat-card" style={{ cursor: 'default' }}>
            <img
              src={cat.image_url || '/images/cat1.png'}
              alt={cat.name}
              className="cat-card-image"
            />
            <div className="cat-card-body">
              <h3 className="cat-card-name">{cat.name}</h3>
              <p className="cat-card-breed">{cat.breed}</p>
              <div className="cat-card-info">
                <span> {cat.age} лет</span>
                <span>{cat.gender === 'Мальчик' ? '♂' : '♀'} {cat.gender}</span>
              </div>
              <p className="cat-card-desc">{cat.description}</p>
              <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => handleEdit(cat)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '20px',
                    border: 'none',
                    background: '#e3f2fd',
                    color: '#1976d2',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    flex: 1,
                  }}
                >
                    Редактировать
                </button>
                <button
                  onClick={() => handleDelete(cat.id)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '20px',
                    border: 'none',
                    background: '#ffe0e0',
                    color: '#c62828',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    flex: 1,
                  }}
                >
                   Удалить
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
