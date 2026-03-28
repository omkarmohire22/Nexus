
import { NextResponse } from 'next/server';
import { MOCK_EVENTS } from '@/lib/data';

export async function GET() {
    // Simulating database latency
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json({
        data: MOCK_EVENTS,
        messsage: "Events fetched successfully"
    });
}
