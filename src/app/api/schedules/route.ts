import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { scheduleSchema } from '@/lib/validations/post';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Zod Validation (OWASP A08: Data Integrity)
        const result = scheduleSchema.safeParse(body);
        if (!result.success) {
            return NextResponse.json({ error: 'Invalid data', details: result.error.errors }, { status: 400 });
        }

        const newSchedule = await prisma.schedule.create({
            data: result.data,
        });

        return NextResponse.json(newSchedule, { status: 201 });
    } catch (error) {
        console.error('Failed to add schedule:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
