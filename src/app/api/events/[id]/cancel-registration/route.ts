import { tryFetch } from '../../../tryFetch';
import { NextResponse } from 'next/server';

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL

export async function PUT(request: Request, { params }: { params: { id: string } }) {
    const param = await params;
    const id = param.id;
    const fetch = await tryFetch(`${API_URL}/api/events/${id}/cancel-registration`, 'PUT', 'Failed to cancel registration.');
    return NextResponse.json(fetch);
}