import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function POST(request: Request) {
  const body = await request.json();
  const { action, name, email, password, phone } = body;

  try {
    if (action === 'register') {
      const exists = await pool.query(
        'SELECT id FROM users WHERE email = $1',
        [email]
      );
      if (exists.rows.length > 0) {
        return NextResponse.json(
          { error: 'Пользователь с таким email уже существует' },
          { status: 400 }
        );
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      const result = await pool.query(
        `INSERT INTO users (name, email, password, phone, role) 
         VALUES ($1, $2, $3, $4, 'user') 
         RETURNING id, name, email, role`,
        [name, email, hashedPassword, phone]
      );
      return NextResponse.json({ user: result.rows[0] });
    }

    if (action === 'login') {
      const result = await pool.query(
        `SELECT id, name, email, password, role FROM users WHERE email = $1`,
        [email]
      );

      if (result.rows.length === 0) {
        return NextResponse.json(
          { error: 'Неверный email или пароль' },
          { status: 401 }
        );
      }

      const user = result.rows[0];
      const isValid = await bcrypt.compare(password, user.password);
      
      if (!isValid) {
        return NextResponse.json(
          { error: 'Неверный email или пароль' },
          { status: 401 }
        );
      }

      const { password: _, ...userWithoutPassword } = user;
      return NextResponse.json({ user: userWithoutPassword });
    }

    if (action === 'getProfile') {
      const result = await pool.query(
        `SELECT id, name, email, phone, role, created_at FROM users WHERE id = $1`,
        [body.userId]
      );
      
      if (result.rows.length === 0) {
        return NextResponse.json({ error: 'Пользователь не найден' }, { status: 404 });
      }
      return NextResponse.json({ user: result.rows[0] });
    }
  } catch (error) {
    console.error('Ошибка авторизации:', error);
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}
