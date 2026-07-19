'use client'

export function Button({ text, green, red, id, disabled, action }: { text: string; green?: boolean; red?: boolean; id: number; disabled?: boolean; action: (id: number) => Promise<any>|void }) {
    const defaultColorClasses = green ? 'bg-green-200 border-green-500' : red ? 'bg-red-200 border-red-500' : 'bg-gray-200 border-gray-500';
    const hoverColorClasses = green ? 'hover:bg-green-600 hover:text-white hover:border-green-900' : red ? 'hover:bg-red-600 hover:text-white hover:border-red-900' : 'hover:bg-gray-600 hover:text-white hover:border-gray-900';

    return (
        <button className={`cursor-pointer border ${defaultColorClasses} ${hoverColorClasses} rounded my-2 mx-4 p-2 disabled:cursor-not-allowed disabled:opacity-50`}
             disabled={disabled}
             onClick={async () => await action(id)}>
            {text}
        </button>
    )
}
