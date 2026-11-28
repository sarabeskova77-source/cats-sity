import Link from 'next/link';
import pool from '@/lib/db';
import { notFound } from 'next/navigation';

async function getCat(id: string) {
  const result = await pool.query('SELECT * FROM cats WHERE id = $1', [id]);
  return result.rows[0];
}

export default async function CatDetailPage({
  params,
}: {
  params: Promise<{ id: string }>; 
}) {
  const { id } = await params; 
  const cat = await getCat(id);
  
  if (!cat) notFound();

  return (
    <main className="cat-detail">
      <div className="cat-detail-card">
        <img
          src={cat.image_url || '/images/cat1.png'}
          alt={cat.name}
          className="cat-detail-image"
        />
        <div className="cat-detail-info">
          <h1>{cat.name}</h1>
          <p className="breed">{cat.breed}</p>

          <div className="info-grid">
            <div className="info-item">
              <span>Возраст</span>
              <strong>{cat.age} {cat.age === 1 ? 'год' : cat.age < 5 ? 'года' : 'лет'}</strong>
            </div>
            <div className="info-item">
              <span>Пол</span>
              <strong>{cat.gender}</strong>
            </div>
            <div className="info-item">
              <span>Окрас</span>
              <strong>{cat.color}</strong>
            </div>
            <div className="info-item">
              <span>Порода</span>
              <strong>{cat.breed}</strong>
            </div>
          </div>

          <p className="description">{cat.description}</p>

          <Link href={`/apply/${cat.id}`} className="btn-adopt" style={{ textDecoration: 'none', display: 'inline-block' }}>
            Забрать домой 
          </Link>
        </div>
      </div>
    </main>
  );
}

