import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  try {
    let result;
    if (query) {
      result = await pool.query(
        `SELECT * FROM cats WHERE status = 'available' 
         AND (
           name ILIKE $1 
           OR breed ILIKE $1 
           OR color ILIKE $1 
           OR description ILIKE $1
         )
         ORDER BY created_at DESC`,
        [`%${query}%`]
      );
    } else {
      result = await pool.query(
        `SELECT * FROM cats WHERE status = 'available' ORDER BY created_at DESC`
      );
    }
    
    console.log(` Поиск "${query}": найдено ${result.rows.length} кошек`);
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error(' Ошибка поиска:', error);
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}