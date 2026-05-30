# Frontend Logger Task

This project implements a reusable frontend logging utility that sends logs to a remote evaluation API.

## What is included

- `src/middleware/logger.js` — reusable `Log(stack, level, packageName, message)` function
- `src/config/loggerConfig.js` — logging configuration and allowed values enforcement
- `src/auth/authService.js` — login flow with frontend logging
- `src/api/productsApi.js` — example API call with logging
- `src/hooks/useAuth.jsx` — auth hook with login/logout logs
- `src/pages/*` — page components that trigger logs on important events
- `src/components/LoginButton.jsx` — reusable component logging clicks

## How to run

1. Install dependencies

```bash
npm install
```

2. Start the local development server

```bash
npm run dev
```

3. Open the URL shown in the terminal.

## Logging rules

- `stack` must be: `frontend`
- `level` must be: `debug`, `info`, `warn`, `error`, `fatal`
- `packageName` must be one of:
  - `api`
  - `component`
  - `hook`
  - `page`
  - `state`
  - `style`
  - `auth`
  - `config`
  - `middleware`
  - `utils`

## Notes

- The dashboard content comes from the public JSONPlaceholder API at `https://jsonplaceholder.typicode.com/users?_limit=8`.
- No API key is required for the demo data.
- The logger is designed to avoid app crashes if the API is unreachable.
- Authorization headers can be enabled by setting `VITE_LOG_AUTH_TOKEN` in a `.env` file.
