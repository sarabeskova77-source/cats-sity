'use client';
import { useState } from 'react';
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
}
export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [cats, setCats] = useState<Cat[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!query.trim()) {
      setCats([]);
      setSearched(false);
      return;
    }
    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(`/api/cats?q=${encodeURIComponent(query)}`);
      const data = await res.json();
    
      console.log('Результаты поиска:', data);
      
      if (Array.isArray(data)) {
        setCats(data);
      } else {
        setCats([]);
      }
    } catch (error) {
      console.error('Ошибка поиска:', error);
      setCats([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="search-container">
      <h1 className="catalog-title"> Поиск кошки</h1>
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '15px', maxWidth: '700px', margin: '0 auto 40px' }}>
        <input
          type="text"
          className="search-input"
          placeholder="Введите имя, породу, окрас или описание..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ flex: 1 }}
        />
        <button 
          type="submit"
          className="btn-primary"
          style={{ 
            border: 'none', 
            cursor: 'pointer', 
            fontSize: '1rem',
            padding: '16px 32px',
            whiteSpace: 'nowrap'
          }}
          disabled={loading}
        >
          {loading ? 'Ищем...' : ' Найти'}
        </button>
      </form>

      {searched && (
        <>
          {cats.length > 0 ? (
            <>
              <h2 style={{ color: '#d4647a', marginBottom: '20px', textAlign: 'center' }}>
                Найдено: {cats.length} {cats.length === 1 ? 'кошка' : cats.length < 5 ? 'кошки' : 'кошек'}
              </h2>
              <div className="cats-grid">
                {cats.map((cat) => (
                  <Link href={`/catalog/${cat.id}`} key={cat.id} className="cat-card">
                    <img
                      src={cat.image_url || '/images/cat1.png'}
                      alt={cat.name}
                      className="cat-card-image"
                    />
                    <div className="cat-card-body">
                      <h3 className="cat-card-name">{cat.name}</h3>
                      <p className="cat-card-breed">{cat.breed}</p>
                      <div className="cat-card-info">
                        <span> {cat.age} {cat.age === 1 ? 'год' : cat.age < 5 ? 'года' : 'лет'}</span>
                        <span>{cat.gender === 'Мальчик' ? '♂' : '♀'} {cat.gender}</span>
                      </div>
                      <p className="cat-card-desc">{cat.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#888' }}>
              <p style={{ fontSize: '3rem', marginBottom: '20px' }}></p>
              <p style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Ничего не найдено</p>
              <p style={{ fontSize: '0.95rem' }}>Попробуйте изменить запрос или посмотрите весь каталог</p>
              <Link href="/catalog" className="btn-outline" style={{ display: 'inline-block', marginTop: '20px', textDecoration: 'none' }}>
                Смотреть каталог
              </Link>
            </div>
          )}
        </>
      )}
    </main>
  );
}
