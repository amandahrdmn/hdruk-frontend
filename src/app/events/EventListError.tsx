'use client'

export function EventListError() {
    return (
        <div className="bg-grey-400 text-white-900 flex flex-col justify-center items-center antialiased mt-4">
            <p>Error fetching events</p>
            <p>Please try again later.</p>
        </div>
    )
}
