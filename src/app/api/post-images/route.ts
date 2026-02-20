import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { postImageSchema } from '@/lib/validations/post';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Zod Validation (OWASP A08: Data Integrity)
        const result = postImageSchema.safeParse(body);
        if (!result.success) {
            return NextResponse.json({ error: 'Invalid data', details: result.error.errors }, { status: 400 });
        }

        const newImage = await prisma.postImage.create({
            data: result.data,
        });

        return NextResponse.json(newImage, { status: 201 });
    } catch (error) {
        console.error('Failed to add post image:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
