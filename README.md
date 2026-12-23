# Kamerton | Full-system workspace

A project workspace containing the agency website frontend and a separate backend directory.

## Features

- Responsive frontend with reusable layout, modal and interactive components.
- Frontend source is in `kmt/`; the `kmt-api/` directory is retained as a separate backend workspace reference.
- This snapshot does not contain a complete, verified backend setup.

## Tech stack

React · TypeScript · Vite · Tailwind CSS · Framer Motion · React Hook Form · Zod.

## Local development

Install Node.js and npm. Run the commands from [`kmt/`](./kmt).

```bash
npm install
npm run dev
npm run build
npm run lint
```

The commands start only the checked-in frontend. A functional API may require additional backend source/configuration.
