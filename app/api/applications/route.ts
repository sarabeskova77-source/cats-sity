import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');

    let query = `
      SELECT a.*, u.name as user_name, u.email as user_email, 
             c.name as cat_name, c.breed as cat_breed
      FROM applications a
      LEFT JOIN users u ON a.user_id = u.id
      LEFT JOIN cats c ON a.cat_id = c.id
      ORDER BY a.created_at DESC
    `;

    if (status) {
      query += ` WHERE a.status = $1`;
      const result = await pool.query(query, [status]);
      return NextResponse.json(result.rows);
    }

    const result = await pool.query(query);
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Ошибка получения заявок:', error);
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { user_id, cat_id, phone, address, comment } = body;

    if (!user_id || !cat_id || !phone || !address) {
      return NextResponse.json(
        { error: 'Заполните все обязательные поля' },
        { status: 400 }
      );
    }

    const exists = await pool.query(
      'SELECT id FROM applications WHERE user_id = $1 AND cat_id = $2 AND status = $3',
      [user_id, cat_id, 'pending']
    );

    if (exists.rows.length > 0) {
      return NextResponse.json(
        { error: 'Вы уже подавали заявку на эту кошку' },
        { status: 400 }
      );
    }

    const result = await pool.query(
      `INSERT INTO applications (user_id, cat_id, phone, address, comment, status) 
       VALUES ($1, $2, $3, $4, $5, 'pending') 
       RETURNING *`,
      [user_id, cat_id, phone, address, comment || '']
    );

    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error('Ошибка создания заявки:', error);
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        { error: 'Укажите ID и статус' },
        { status: 400 }
      );
    }
    const result = await pool.query(
      'UPDATE applications SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );

    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Заявка не найдена' }, { status: 404 });
    }
    if (status === 'approved') {
      const application = result.rows[0];
      await pool.query(
        "UPDATE cats SET status = 'adopted' WHERE id = $1",
        [application.cat_id]
      );
    }

    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error('Ошибка обновления заявки:', error);
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}