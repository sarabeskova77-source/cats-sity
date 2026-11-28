import Link from 'next/link';
export default function Home() {
  return (
    <main>
      <section className="hero">
        <h1>Найди своего пушистого друга</h1>
        <p>
          Тысячи кошек ждут любящую семью. Подари дом тому, кто нуждается в тепле и заботе.
        </p>
        <Link href="/catalog" className="btn-adopt">
          Смотреть каталог
        </Link>
      </section>

      <section className="catalog-container">
        <h2 className="catalog-title">Почему стоит взять кошку из приюта?</h2>
        <div className="cats-grid">
          <div className="cat-card-body" style={{ background: 'white', borderRadius: '20px', padding: '30px', boxShadow: '0 10px 30px rgba(255,182,193,0.2)' }}>
            <h3 style={{ color: '#d4647a', marginBottom: '10px' }}>Спасённая жизнь</h3>
            <p style={{ color: '#777' }}>Вы даёте второй шанс животному, которое нуждается в доме.</p>
          </div>
          <div className="cat-card-body" style={{ background: 'white', borderRadius: '20px', padding: '30px', boxShadow: '0 10px 30px rgba(255,182,193,0.2)' }}>
            <h3 style={{ color: '#d4647a', marginBottom: '10px' }}>Здоровье</h3>
            <p style={{ color: '#777' }}>Все кошки привиты и стерилизованы перед передачей.</p>
          </div>
          <div className="cat-card-body" style={{ background: 'white', borderRadius: '20px', padding: '30px', boxShadow: '0 10px 30px rgba(255,182,193,0.2)' }}>
            <h3 style={{ color: '#d4647a', marginBottom: '10px' }}>Настоящая любовь</h3>
            <p style={{ color: '#777' }}>Кошки из приюта особенно благодарны и ласковы.</p>
          </div>
        </div>
      </section>
    </main>
  );
}