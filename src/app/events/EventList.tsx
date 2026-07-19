import { getEvents } from './server_api_routes'
import Event from './Event'
import { EventListError } from './EventListError'

export default async function EventList() {
  const res = await getEvents();

  return (
    (res && 'message' in res && !res.response) ? (
      <EventListError />
    ) : (
    <div className="bg-grey-400 text-white-900 flex flex-col justify-center items-center antialiased mt-4">
      {res.response.data.map((event: { id: number; name: string; time: string; registrations: number }) => (
        <Event data={event} key={event.id} />
      ))}
    </div>
    )
  )
}