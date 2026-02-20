import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { postLinkSchema } from '@/lib/validations/post';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Zod Validation (OWASP A08: Data Integrity)
        const result = postLinkSchema.safeParse(body);
        if (!result.success) {
            return NextResponse.json({ error: 'Invalid data', details: result.error.errors }, { status: 400 });
        }

        const newLink = await prisma.postLink.create({
            data: result.data,
        });

        return NextResponse.json(newLink, { status: 201 });
    } catch (error) {
        console.error('Failed to add post link:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
