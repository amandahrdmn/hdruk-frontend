export async function tryFetch(url: string, method: 'GET' | 'PUT' | 'POST' | 'DELETE', error_message = ""): Promise<{ code: number, message?: string, response?: any }> {
    try {
        const res = await fetch(url, {
            method: method,
            cache: 'no-store',
        })

        const contentType = res.headers.get("content-type");

        const response = contentType && contentType.includes("application/json") ?
            await res.json() : null;

        if (res.status < 200 || res.status >= 300) {
            const message = response?.message || error_message || `Failed to ${method} ${url}.`;

            return { code: res.status, message: message };
        }

        return { code: res.status, message: null, response: response };
    } catch (error) {
        return { code: 500, message: error_message || `Failed to ${method} ${url}.` };
    }
}