import { EventClient } from './EventClient';

export default async function Event({ data }: { data: { id: number; name: string; time: string; registrations: number } }) {
    return (
        <EventClient initialData={data} />
    )
}
