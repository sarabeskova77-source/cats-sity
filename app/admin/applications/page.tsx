'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Application {
  id: number;
  user_id: number;
  cat_id: number;
  user_name: string;
  user_email: string;
  cat_name: string;
  cat_breed: string;
  phone: string;
  address: string;
  comment: string;
  status: string;
  created_at: string;
}

export default function ApplicationsPage() {
  const router = useRouter();
  const [applications, setApplications] = useState<Application[]>([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (!stored) {
      router.push('/login');
      return;
    }
    const user = JSON.parse(stored);
    if (user.role !== 'admin') {
      router.push('/');
      return;
    }
    loadApplications();
  }, [router, filter]);

  const loadApplications = async () => {
    const url = filter === 'all' 
      ? '/api/applications' 
      : `/api/applications?status=${filter}`;
    const res = await fetch(url);
    const data = await res.json();
    setApplications(data);
  };

  const handleStatusChange = async (id: number, status: string) => {
    const res = await fetch('/api/applications', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });

    if (res.ok) {
      loadApplications();
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, { bg: string; color: string; text: string }> = {
      pending: { bg: '#fff3cd', color: '#856404', text: ' Ожидает' },
      approved: { bg: '#d4edda', color: '#155724', text: ' Одобрена' },
      rejected: { bg: '#f8d7da', color: '#721c24', text: ' Отклонена' },
    };
    const s = styles[status] || styles.pending;
    return (
      <span style={{
        padding: '5px 12px',
        borderRadius: '20px',
        fontSize: '0.85rem',
        background: s.bg,
        color: s.color,
      }}>
        {s.text}
      </span>
    );
  };

  return (
    <main className="catalog-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '15px' }}>
        <h1 className="catalog-title" style={{ margin: 0 }}> Заявки на усыновление</h1>
        <Link href="/admin" className="btn-outline" style={{ textDecoration: 'none' }}>
          ← Админ-панель
        </Link>
      </div>

      {/* Фильтры */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '30px', flexWrap: 'wrap' }}>
        {['all', 'pending', 'approved', 'rejected'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '10px 20px',
              borderRadius: '20px',
              border: 'none',
              background: filter === f ? '#e8879a' : 'white',
              color: filter === f ? 'white' : '#666',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: filter === f ? 600 : 400,
            }}
          >
            {f === 'all' ? 'Все' : f === 'pending' ? ' Ожидают' : f === 'approved' ? ' Одобрены' : ' Отклонены'}
          </button>
        ))}
      </div>

      {applications.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#888' }}>
          <p style={{ fontSize: '3rem', marginBottom: '20px' }}></p>
          <p>Заявок пока нет</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {applications.map((app) => (
            <div key={app.id} style={{
              background: 'white',
              borderRadius: '16px',
              padding: '25px',
              boxShadow: '0 5px 20px rgba(255, 182, 193, 0.2)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', flexWrap: 'wrap', gap: '10px' }}>
                <div>
                  <h3 style={{ color: '#d4647a', marginBottom: '5px' }}>
                     {app.cat_name} ({app.cat_breed})
                  </h3>
                  <p style={{ color: '#888', fontSize: '0.9rem' }}>
                    Заявка от {new Date(app.created_at).toLocaleDateString('ru-RU')}
                  </p>
                </div>
                {getStatusBadge(app.status)}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '15px' }}>
                <div>
                  <span style={{ color: '#aaa', fontSize: '0.8rem' }}>Заявитель</span>
                  <p style={{ color: '#4a4a4a', fontWeight: 600 }}>{app.user_name}</p>
                </div>
                <div>
                  <span style={{ color: '#aaa', fontSize: '0.8rem' }}>Email</span>
                  <p style={{ color: '#4a4a4a' }}>{app.user_email}</p>
                </div>
                <div>
                  <span style={{ color: '#aaa', fontSize: '0.8rem' }}>Телефон</span>
                  <p style={{ color: '#4a4a4a', fontWeight: 600 }}>{app.phone}</p>
                </div>
                <div>
                  <span style={{ color: '#aaa', fontSize: '0.8rem' }}>Адрес</span>
                  <p style={{ color: '#4a4a4a' }}>{app.address}</p>
                </div>
              </div>

              {app.comment && (
                <div style={{ background: '#fff5f7', padding: '12px', borderRadius: '12px', marginBottom: '15px' }}>
                  <span style={{ color: '#aaa', fontSize: '0.8rem' }}>Комментарий:</span>
                  <p style={{ color: '#666', marginTop: '5px' }}>{app.comment}</p>
                </div>
              )}

              {app.status === 'pending' && (
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => handleStatusChange(app.id, 'approved')}
                    style={{
                      padding: '10px 24px',
                      borderRadius: '20px',
                      border: 'none',
                      background: '#d4edda',
                      color: '#155724',
                      cursor: 'pointer',
                      fontWeight: 600,
                    }}
                  >
                     Одобрить
                  </button>
                  <button
                    onClick={() => handleStatusChange(app.id, 'rejected')}
                    style={{
                      padding: '10px 24px',
                      borderRadius: '20px',
                      border: 'none',
                      background: '#f8d7da',
                      color: '#721c24',
                      cursor: 'pointer',
                      fontWeight: 600,
                    }}
                  >
                     Отклонить
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}