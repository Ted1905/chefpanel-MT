# ChefPanel MT

Restaurant menu management demo built with Vue 2 and an Express API.

## Features

- Create, edit, activate, deactivate and remove dishes
- Public customer menu organized by category
- Numeric price, calorie and preparation-time validation
- JSON-based menu persistence between API restarts
- Form error handling and input validation

## Requirements

Node.js 20+ and npm.

## Run

In one terminal:

```sh
cd api
npm install
npm start
```

In another terminal:

```sh
cd app
npm install
npm run dev
```

Open the development URL displayed by the Vue server. The API listens on localhost port 9000.

## Tests

```sh
cd api
npm test
```

## Data format

`price` is a non-negative numeric amount in EUR, `calories` is a non-negative numeric value in kcal, and `waiting_time` is a positive integer number of minutes.

Legacy seeded menu items are normalized at API startup. Edited menu data is stored in `api/data/dishes.json` and excluded from Git.

## Scope

This is a local development demo, not a production-ready multi-user restaurant platform. The API has no user authentication, so do not expose port 9000 to the public internet.

The application is intentionally based on the original Vue 2 project. A future modernization could move to Vue 3, add authentication and a database, and integrate real booking and property availability services.
