import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { userSchema } from '@/lib/validations/user';

export async function GET() {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                email: true,
                username: true,
                role: true,
                createdAt: true,
            }, // Avoid returning passwords
        });
        return NextResponse.json(users);
    } catch (error) {
        console.error('Failed to fetch users:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Zod Validation (OWASP A08: Data Integrity)
        const result = userSchema.safeParse(body);
        if (!result.success) {
            return NextResponse.json({ error: 'Invalid data', details: result.error.errors }, { status: 400 });
        }

        // Check if user already exists
        const existingUser = await prisma.user.findFirst({
            where: {
                OR: [
                    { email: result.data.email },
                    { username: result.data.username }
                ]
            }
        });

        if (existingUser) {
            return NextResponse.json({ error: 'User with this email or username already exists' }, { status: 409 });
        }

        // Hash password (simulated for now, replace with proper bcrypt/argon2 hashing later)
        // OWASP A07: Identify and Authentication Failures -> Store passwords securely
        // In a real scenario: const hashedPassword = await bcrypt.hash(result.data.password, 10);
        const hashedPassword = result.data.password; // TODO: Implement real hashing when setting up Auth

        const newUser = await prisma.user.create({
            data: {
                ...result.data,
                password: hashedPassword,
            },
            select: {
                id: true,
                email: true,
                username: true,
                role: true,
                createdAt: true,
            } // Exclude password from response
        });

        return NextResponse.json(newUser, { status: 201 });
    } catch (error) {
        console.error('Failed to create user:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
