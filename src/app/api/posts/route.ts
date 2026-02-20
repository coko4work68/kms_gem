import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { postSchema } from '@/lib/validations/post';

export async function GET() {
    try {
        const posts = await prisma.post.findMany({
            include: {
                category: true,
                images: true,
                links: true,
                schedules: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
        return NextResponse.json(posts);
    } catch (error) {
        console.error('Failed to fetch posts:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Zod Validation (OWASP A08: Data Integrity)
        const result = postSchema.safeParse(body);
        if (!result.success) {
            return NextResponse.json({ error: 'Invalid data', details: result.error.errors }, { status: 400 });
        }

        const newPost = await prisma.post.create({
            data: result.data,
        });

        return NextResponse.json(newPost, { status: 201 });
    } catch (error) {
        console.error('Failed to create post:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
