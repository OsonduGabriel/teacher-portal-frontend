# Teachers Portal - Frontend

React + Vite + plain CSS.

## Setup
1. `npm install`
2. `npm run dev`  -> http://localhost:5173  (the backend must be running on port 5000)

## Production
1. Copy `.env.example` to `.env` and set `VITE_API_URL` to your API address
2. `npm run build`  -> upload the `dist` folder to any static host
3. On the backend set `CLIENT_ORIGIN` to the address of the deployed frontend
