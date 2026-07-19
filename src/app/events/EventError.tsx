'use client'

export function EventError({ message }: { message: string }) {
    return (
        <div className="min-w-[300px] max-w-[600px] flex flex-col sm:flex-row justify-center items-center m-2 p-2 sm:p-4 bg-red-200 padding-3 border border-red-500 rounded-md">
            <div>{message}</div>
        </div>
    )
}
