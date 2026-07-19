# Event Page Scaffold ▲

## Introduction

This repository is a front end project tied to a technical test. It is based in Next.js v15+ and is linked to a Laravel RESTful API available [here](https://github.com/amandahrdmn/hdruk-backend). This document is solely focused on the frontend Next.js portion of the technical test. For backend API walkthrough, documentation and acceptance criteria, please see the backend repo.

## Walkthrough

### Installation

First, ensure you have set up the backend API correctly and have set all necessary .env variables (see [the backend repository](https://github.com/amandahrdmn/hdruk-backend) for detailed instructions):

Next, clone this repository and install its dependencies with `npm install`. Then, copy the `.env.example` file to `.env.local` and supply the URL of your backend:

```
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

Finally, run the application via `npm run dev`. The application will be available at `http://localhost:3000`:

```
npm run dev
```

### Events Page

A page displaying all events and their details can be found at `http://localhost:3000/events`. You will also be able to register for an event and cancel event registration (these increase/decrease registrations count for an event via the API).

#### Frontend API Endpoints

This frontend API depends on the following backend endpoints:

- `GET /api/events` index endpoint to render the events page list.
- `GET /api/events/{id}` show endpoint used to refresh one event after registration/cancellation
- `PUT /api/events/{id}/register` increases event registrations count by 1
- `PUT /api/events/{id}/cancel-registration` decreases event registrations count by 1

The frontend expects each event object (returned by `/api/events` and `/api/events/{id}`) to include at least: `id`, `name`, `time`, and `registrations`.
An HTTP 200 status is expected for the `/api/events/{id}/register` and `/api/events/{id}/cancel-registration` endpoints.

For more detailed information on the backend repository's endpoints, it can be found here: [hdruk-backend](https://github.com/amandahrdmn/hdruk-backend).

#### Considerations/Assumptions

- Client-side API calls are proxied through Next.js to avoid direct backend API calls.
- Assumption of no authentication and per-user registration/cancellation needed. Registration/cancellation only increase/decrease a registration count stored in the DB; they do not add user-event combinations.
- Assumption of no cross-client syncing necessary. If so, this would be done via a websocket on a per-event basis.
- Real-time data updates occur via a separate (proxied) API call to retrieve the updated event data, which is then used to update the relevant event's displayed information.
- Event data is not re-rendered en masse on event registration/cancellation: this is done on a per-event basis, dependent on registration/cancellation success.

## Setup Requirements

Tested using node v24+

## Criteria

- [x] Display a list of events with their name, date and current registration count
- [x] Include a “Register” and “Cancel Registration” button next to each event that increases / decreases the count in real-time
- [x] Ensure the UI updates efficiently after a registration (ie. Simulate real-time updates without a full page reload)

## Out of Scope

- Authentication
- Per-user registration & identity tracking
- Cross-client live sync
- Automated front end testing (e.g. Cypress)

## Verification Steps

1. Open `http://localhost:3000/events`
2. Click the 'Register' button and verify the event count has increased for the correct event
3. Click the 'Cancel Registration' button and verify the event count has decreased for the correct event
4. Verify lack of full page reload and reload/rehydration of updated event via inspection of the Network tab


## License

This Event Page Scaffold project is open-sourced software licensed under the [MIT license](LICENSE.md).
