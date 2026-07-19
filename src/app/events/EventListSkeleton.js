export default function EventListSkeleton() {
  return (
    <div className="bg-grey-400 text-white-900 flex flex-col justify-center items-center antialiased">
      <p>Loading events...</p>
      <div className="min-w-[300px] max-w-[600px] flex flex-row sm:justify-between items-center m-2 p-4 sm:p-2 bg-white padding-3 border rounded-md">
            <div className="flex flex-col sm:flex-col sm:justify-between items-center w-full h-[50px]">
                <div></div>
                <div></div>
            </div>
            <div className="cursor-pointer text-blue-500"></div>
        </div>
    </div>
  )
}