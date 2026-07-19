'use client'

import { useState } from 'react';

import { Button } from "../components/Button";
import { EventError } from './EventError';

export function EventClient({ initialData }: { initialData: { id: number; name: string; time: string; registrations: number } }) {
    const [data, setData] = useState(initialData);
    const [error, setError] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const processError = (res: { code: number, message?: string, response?: any }) => {
        if (!res || res.message !== null) {
            setError(res.message);
            setIsProcessing(false);
            return true;
        }

        setError(null);
        return false;
    }

    const reloadEvent = async () => {
        const res = await fetch(`/api/events/${initialData.id}`)
            .then((data) => data.json());

        if (processError(res)) {
            return;
        }

        setData(res.response);
    };

    const register = async (id: number) => {
        setIsProcessing(true);
        try {
            const res = await fetch(`/api/events/${id}/register`, {
                method: 'PUT',
            }).then((data) => data.json());

            if (processError(res)) {
                return;
            }

            await reloadEvent();
        } catch (error) {
            setError('An unexpected error occurred while registering for the event.');
        } finally {
            setIsProcessing(false);
        }
    };

    const cancelRegistration = async (id: number) => {
        setIsProcessing(true);
        try {
            const res = await fetch(`/api/events/${id}/cancel-registration`, {
                method: 'PUT',
            }).then((data) => data.json());

            if (processError(res)) {
                return;
            }

            await reloadEvent();
        } catch (error) {
            setError('An unexpected error occurred while cancelling event registration.');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div key={data.id} className="min-w-[300px] max-w-[600px] m-2 p-2 sm:p-4 bg-white padding-3 border rounded-md">
            {error ? <EventError message={error} /> : null}
            <div key={data.id} className="flex flex-col sm:flex-row sm:justify-between items-center w-full">
                <div className="flex flex-col sm:items-start items-center w-full">
                    <div><b>Name:</b> {data.name}</div>
                    <div><b>Date:</b> {data.time}</div>
                    <div><b>Registrations:</b> {data.registrations}</div>
                </div>
                <Button text="Register" green={true} id={data.id} disabled={isProcessing} action={register} />
                <Button text="Cancel Registration" red={true} id={data.id} disabled={isProcessing} action={cancelRegistration} />
            </div>
        </div>
    )
}
