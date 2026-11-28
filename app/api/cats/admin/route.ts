import { NextResponse } from 'next/server';
import pool from '@/lib/db';
export async function GET() {
  try {
    const result = await pool.query(
      `SELECT * FROM cats ORDER BY created_at DESC`
    );
    return NextResponse.json(result.rows);
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, breed, age, gender, color, description, image_url } = body;

    const result = await pool.query(
      `INSERT INTO cats (name, breed, age, gender, color, description, image_url, status) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'available') 
       RETURNING *`,
      [name, breed, age, gender, color, description, image_url]
    );
    return NextResponse.json(result.rows[0]);
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    console.log(' Получены данные для обновления:', body);
    const { id, name, breed, age, gender, color, description, image_url, status } = body;
    if (!id || !name || !breed || !description) {
      console.error(' Пустые обязательные поля:', { id, name, breed, description });
      return NextResponse.json(
        { error: 'Заполните все обязательные поля (Имя, Порода, Описание)' },
        { status: 400 }
      );
    }
    const ageNumber = parseInt(age);
    if (isNaN(ageNumber)) {
      return NextResponse.json(
        { error: 'Возраст должен быть числом' },
        { status: 400 }
      );
    }
    const result = await pool.query(
      `UPDATE cats 
       SET name = $1, breed = $2, age = $3, gender = $4, 
           color = $5, description = $6, image_url = $7, status = $8 
       WHERE id = $9 
       RETURNING *`,
      [name, breed, ageNumber, gender, color || '', description, image_url || '', status || 'available', id]
    );
    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Кошка не найдена' }, { status: 404 });
    }
    console.log('Кошка обновлена:', result.rows[0].name);
    return NextResponse.json(result.rows[0]);
  } catch (error: any) {
    console.error('Ошибка обновления:', error.message);
    console.error('Детали:', error.detail);
    console.error('Код:', error.code);
    return NextResponse.json(
      { error: 'Ошибка сервера: ' + error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'ID не указан' }, { status: 400 });
    }
    await pool.query('DELETE FROM cats WHERE id = $1', [id]);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}

