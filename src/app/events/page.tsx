import '../global.css'
import EventList from './EventList'
import EventListSkeleton from './EventListSkeleton'
import { Suspense } from 'react'

export default function Events() {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen py-2">
                <header className="flex flex-col items-center justify-center w-full">
                    <h1>Welcome to the Events Page</h1>
                    <p>View the list of available events below.</p>
                </header>
                <main>
                    <Suspense fallback={<EventListSkeleton />}>
                        <EventList />
                    </Suspense>
                </main>
            </div>
        )
    }
