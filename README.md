# ChefPanel MT

A restaurant menu management prototype originally built in 2022 with Vue.js and Node.js/Express. The application includes a dashboard, menu administration, dish creation and editing, availability controls and a customer-facing menu.

## Architecture

- **Frontend:** Vue 2.7, Vue Router, BootstrapVue, Axios and Vite.
- **Backend:** Node.js, Express, JSON REST API.
- **Data:** In-memory demo dataset. Changes reset when the API restarts.
- **Quality:** Server-side field validation and automated unit/HTTP contract tests.

This is a local demonstration project, not a production restaurant system. Authentication, authorization, persistent storage and production deployment hardening are outside this maintenance release. Vue 2 is end-of-life; a Vue 3 migration is a future improvement.

## Run locally

Use Node.js 20 or 22. Open two terminals from the repository root.

```sh
cd api
npm install
npm test
npm start
```

```sh
cd app
npm install
npm run dev
```

Open `http://localhost:8080`. The API listens on loopback port 9000. The application expects that address. Use `npm run build` in `app` to verify the production bundle.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/dishes` | List dishes |
| GET | `/api/dishes/:id` | Retrieve a dish |
| PUT | `/api/dishes` | Create without `_id`, update with `_id` |
| DELETE | `/api/dishes/:id` | Delete one dish |

Sample payload:

```json
{
  "name": "Egg",
  "description": "Boiled or pan",
  "category": "Breakfast",
  "price": 5.25,
  "calories": 155.1,
  "waiting_time": 15,
  "daytime": "morning",
  "is_active": true,
  "image": ""
}
```

Price is a number in EUR (two decimal places maximum), calories are numeric in kcal, and waiting time is an integer in minutes. Currency and unit labels are presentation concerns. Invalid requests return HTTP 400; missing dishes return 404. There is no bulk-delete GET endpoint.

## Maintenance release 1.1

- Correct numeric data types throughout the seed, API and forms.
- Add server-side validation and accurate HTTP status codes.
- Remove destructive GET behavior.
- Preserve original layout and workflows while correcting frontend errors.
- Replace the obsolete webpack setup with Vite and remove the missing store dependency from the application entry point.
- Add regression tests for the data model and HTTP contract.

Original project by Mehmet Taşkın. The maintenance changes were prepared with AI assistance and should be reviewed and tested locally before publication.
