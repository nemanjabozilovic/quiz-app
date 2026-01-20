# Quiz App

A monorepo application for managing quizzes, questions, and user scores, built with Node.js, Express, Prisma, PostgreSQL, React, and TypeScript.

## Prerequisites

- Node.js 20.x or higher
- npm 9.x or higher
- Docker and Docker Compose

## Setup

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Create a `.env` file in the root directory:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5434/quiz_app
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=quiz_app
PORT=5726
VITE_API_URL=http://localhost:5726
FRONTEND_URL=http://localhost:6916
NODE_ENV=development
JWT_SECRET=your-secret-key-change-in-production
```

3. Start the database and pgAdmin:

```bash
docker compose up -d db pgadmin
```

4. Generate Prisma client and run migrations (if running locally):

```bash
npm run prisma:generate
npm run prisma:migrate
```

5. Seed the database (if running locally):

```bash
npm run prisma:seed
```

**Note**: When running via Docker Compose (`docker compose up -d`), database migrations and seeding are automatically executed when the API container starts. You don't need to run them manually.

## Running the Application

### Development Mode

Start the API server:

```bash
npm run dev:api
```

The API will be available at `http://localhost:5726` (port can be configured via PORT environment variable)
API documentation (Swagger) is available at `http://localhost:5726/api-docs`

Start the web application:

```bash
npm run dev:web
```

The web application will be available at `http://localhost:6916` (port can be configured via VITE_API_URL environment variable)

### Docker Compose

To run everything with Docker Compose:

```bash
docker compose up -d
```

**Automatic Setup**: When you run `docker compose up`, the following happens automatically:
- Database migrations are applied
- Database is seeded with initial data
- All services start in the correct order (database → API → Web)

## Useful Commands

- `npm run dev:api` - Start API development server
- `npm run dev:web` - Start web development server
- `npm run build:api` - Build API for production
- `npm run build:web` - Build web app for production
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:seed` - Seed the database

## Access Points

- **Web Application**: http://localhost:6916 (port configurable via VITE_API_URL)
- **API Server**: http://localhost:5726 (port configurable via PORT)
- **API Documentation**: http://localhost:5726/api-docs
- **pgAdmin**: http://localhost:5052 (admin@admin.com / admin)
