import { tryFetch } from '../api/tryFetch';

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL

export async function getEvents() {
    return tryFetch(`${API_URL}/api/events`, 'GET', 'Failed to fetch events.');
}