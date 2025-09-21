# Contacts Project

This project is a Nuxt.js application with a JSON Server backend for managing contacts.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm (v9 or higher recommended)

## Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/bambsRyan/contact-list-app.git
   cd contacts_project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## Running the Project

The project uses `concurrently` to run both the Nuxt development server and the JSON Server backend at the same time.

### Start both servers

```bash
npm run dev
```

- The Nuxt app will be available at [http://localhost:3000](http://localhost:3000)
- The JSON Server API will be available at [http://localhost:8000](http://localhost:8000)

### JSON Server

- The database file is located at `db/db.json`.
- You can access the contacts API at `http://localhost:8000/contacts`.

## Build for Production

To build the Nuxt app for production:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Project Structure

- `app/` - Main Nuxt app files
- `api/` - API utility functions (uses axios)
- `db/` - JSON Server database
- `components/` - Vue components
- `assets/styles/` - SCSS styles
- `schemas/` - Zod schemas for validation

## Custom Scripts

- `npm run dev` - Runs both Nuxt and JSON Server in development
- `npm run build` - Builds the Nuxt app
- `npm run preview` - Previews the production build

## Notes

- Make sure ports 3000 and 8000 are free before running the project.
- You can modify the JSON database in `db/db.json` as needed.

---
