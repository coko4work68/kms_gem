import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { categorySchema } from '@/lib/validations/post';

export async function GET() {
    try {
        const categories = await prisma.category.findMany();
        return NextResponse.json(categories);
    } catch (error) {
        console.error('Failed to fetch categories:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Zod Validation (OWASP A08: Data Integrity)
        const result = categorySchema.safeParse(body);
        if (!result.success) {
            return NextResponse.json({ error: 'Invalid data', details: result.error.errors }, { status: 400 });
        }

        const newCategory = await prisma.category.create({
            data: result.data,
        });

        return NextResponse.json(newCategory, { status: 201 });
    } catch (error) {
        console.error('Failed to create category:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
