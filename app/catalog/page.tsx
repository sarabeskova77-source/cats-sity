import pool from '@/lib/db';
import Link from 'next/link';

async function getCats() {
  const result = await pool.query(
    `SELECT * FROM cats WHERE status = 'available' ORDER BY created_at DESC`
  );
  return result.rows;
}
export default async function CatalogPage() {
  const cats = await getCats();
  return (
    <main className="catalog-container">
      <h1 className="catalog-title"> Каталог кошек</h1>
      <div className="cats-grid">
        {cats.map((cat: any) => (
          <Link href={`/catalog/${cat.id}`} key={cat.id} className="cat-card">
            <img 
            src={cat.image_url || "/images/cat1.png"}
            alt={cat.name}
            className='cat-card-image' />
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
    </main>
  );
}