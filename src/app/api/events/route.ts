import { tryFetch } from '../tryFetch';
import { NextResponse } from 'next/server';

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL

export async function GET(request: Request) {
    return NextResponse.json(await tryFetch(`${API_URL}/api/events`, 'GET', 'Failed to fetch events.'));
}