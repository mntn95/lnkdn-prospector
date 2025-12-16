# lnkdn-prospector

![lnkdn-prospector Screenshot](./public/readme_pic.png)

A futuristic job prospecting tool that aggregates and displays job listings from external APIs in a sleek, cyberpunk-themed single-page application.

## Overview

lnkdn-prospector is an internal tool designed to simplify job prospecting by aggregating job listings from external APIs and presenting them in an intuitive, searchable interface. Built with a futuristic robotic matrix aesthetic, the application features server-side search and pagination for efficient browsing of large job datasets.

**Status**: Stable

**Future Plans**:

- Add database persistence
- Integrate additional job APIs

## Features

- **Job Listings**: Browse job offers with detailed information including title, salary, description, and tags
- **Search Bar**: Real-time search functionality with debounced queries across job titles, descriptions, and tags
- **Pagination**: Efficient server-side pagination for navigating through large job datasets
- **Futuristic UI**: Cyberpunk-inspired design with neon accents and matrix-style visual elements
- **Responsive Design**: Mobile-first responsive layout that works across all device sizes

## Tech Stack

### Frontend

- React 19 with TypeScript
- Vite (build tool)
- TanStack Query (server state management)
- Tailwind CSS (styling)
- Shadcn UI (component library)

### Backend

- Node.js with Express.js
- TypeScript
- In-memory caching

## Configuration

The application requires environment variables for the external API:

- `EXTERNAL_API_URL`: Base URL of the external job listings API
- `EXTERNAL_API_TOKEN`: Authentication token for the external API

## License

Public Domain
