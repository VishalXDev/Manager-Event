Event Manager

A modern web app to create, manage, and track events, built with Next.js 15, React 18, Tailwind CSS, and Zustand for state management.

Events are persisted to the browser's localStorage, so your data stays even after refreshing.

Features

Add, edit, and delete events

Real-time search and filtering

Event status labels: Past, Today, Soon, Upcoming

Responsive UI with Tailwind CSS

Persisted state using Zustand and localStorage

Fully client-side with lightweight dependencies

Tech Stack

Next.js 15 – App router, server/client components

React 18 – UI components

Tailwind CSS – Utility-first styling

Zustand – Global state management with persistence

TypeScript – Optional type safety

pnpm – Fast package management

Installation

Clone the repo:

git clone https://github.com/VishalXDev/Event-Manager-1.git
cd Event-Manager_new/apps/web


Install dependencies:

pnpm install


Run the development server:

pnpm dev


Open your browser at http://localhost:3000

Project Structure
apps/web/
├─ app/
│  ├─ components/      # EventForm.tsx, EventList.tsx
│  ├─ events/          # Event page(s)
│  ├─ page.tsx         # Landing / main page
│  ├─ layout.tsx       # App layout wrapper
│  └─ globals.css      # Tailwind CSS styles
├─ stores/             # Zustand store for events
├─ public/
│  └─ screenshots/     # Screenshot images for landing & events page
├─ package.json
├─ tsconfig.json
└─ ...


Only the folders/files you actively created or modified are shown above. Other boilerplate folders in the Turbo repo template are omitted for clarity.

Usage

Add Event – Fill in the name and date in the form

Search – Filter events by name

Delete – Remove events with a single click

Event Status – Automatically labeled based on date

Screenshots

Landing Page




Events Page




Notes

Events are saved to localStorage

Tailwind requires content paths to match your source files

Make sure to run pnpm dev from the apps/web directory

License

MIT License © VishalXDev