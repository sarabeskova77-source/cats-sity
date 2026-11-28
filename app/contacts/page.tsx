export default function ContactsPage() {
  return (
    <main className="contacts-container">
      <h1>Контакты</h1>

      <div className="contact-item">
        <h3>Адрес</h3>
        <p>г. Москва, ул. Кошачья, д. 7</p>
      </div>

      <div className="contact-item">
        <h3>Телефон</h3>
        <p>+7 (999) 123-45-67</p>
      </div>

      <div className="contact-item">
        <h3>Email</h3>
        <p>cats@home.ru</p>
      </div>

      <div className="contact-item">
        <h3>Часы работы</h3>
        <p>Пн–Вс: 12:00 – 20:00</p>
      </div>
    </main>
  );
}