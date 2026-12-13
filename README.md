# Coffee R Us – Shop & Admin Portal

A single-page React app for a fictional coffee store. Visitors can browse and search products; an administrator can add products, change prices and delete products. Data is saved in a fake REST backend (json-server), so changes survive a page reload.

## Features

- **Home** – store name, tagline and phone number, loaded from the API.
- **Shop** – grid of products with live search by name and filtering by origin.
- **Admin Portal** – form to add a product (with validation), plus a list where each price can be edited and each product deleted.
- **Client-side routing** – `/`, `/shop`, `/admin` and a "Page not found" route, with an underlined active link.
- **Responsive layout** – the sidebar moves above the grid on small screens.

## Tech stack

React, Vite, React Router 7, json-server 0.17.4 (fake backend), Vitest and React Testing Library.

## Setup

Requires Node.js 20.19+ or 22.12+.

### 1. Install

    git clone https://github.com/immanuelgadmark-create/coffee-r-us-admin.git
    cd coffee-r-us-admin
    npm install

### 2. Start the fake backend (terminal 1)

    npm run server

It serves the data from `db.json` at http://localhost:3001.

### 3. Start the app (terminal 2)

    npm run dev

Open the address Vite prints (usually http://localhost:5173).

## Usage

- Use **Shop** to search by name or tick origins to filter.
- Use **Admin Portal** to add a product, edit a price and click **Save price**, or click **Delete**.
- Every change is sent to the backend with POST, PATCH or DELETE and is still there after a reload.

## Tests

    npm test -- --run

The suite covers routing, reading and searching products, creating, updating and deleting products, form validation, error handling and the `useFetch` hook. It uses a fake `fetch`, so the backend does not need to be running.

## Project structure

    src/
      api.js                  base URL of the backend
      App.jsx                 routes
      components/             Navbar, CoffeeCard, SearchFilters, CoffeeForm, AdminList
      context/CoffeeProvider  shared product list and add/update/delete functions
      hooks/                  useFetch (GET) and useCoffee (context access)
      pages/                  Home, Shop, Admin, NotFound
      tests/                  Vitest + React Testing Library tests
    db.json                   sample data served by json-server

## Known limitations

- There is no login: anyone who knows the `/admin` address can use it.
- Only the price can be edited after a product is created.
- Deleting has no confirmation and no undo.
- Search matches product names only, and the origin filter needs an exact match.
- The screen updates only after the backend confirms a change, so it can feel slower on a slow connection.
- json-server is a development tool and rewrites `db.json` whenever data changes. Run `git restore db.json` to reset the sample data.
- There is no pagination and there are no product images.

## Live demo

- App (Vercel): https://coffee-r-us-admin-dh2f.vercel.app
- API (Render): https://coffee-r-us-admin.onrender.com/coffee

The API runs on Render's free plan. It sleeps after about 15 minutes without traffic, so the first request can take up to a minute. Products added, edited or deleted on the live site are kept only until the API restarts, because Render's free disk is not permanent. The sample data from `db.json` returns after a restart or redeploy.

## Deployment

- **Frontend (Vercel):** Vite preset with the environment variable `VITE_API_URL` set to the Render URL. `vercel.json` rewrites every path to `index.html` so direct visits to `/shop` and `/admin` work.
- **Backend (Render):** web service that runs `npm start` (json-server bound to `0.0.0.0` and Render's `PORT`).
