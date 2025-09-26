# Docker Database Setup

This project uses Docker Compose to run a PostgreSQL database locally.

## Prerequisites

- Docker and Docker Compose installed on your system
- Node.js and npm installed

## Quick Start

1. **Start the database:**
   ```bash
   npm run docker:up
   ```

2. **Set up the database schema and seed data:**
   ```bash
   npm run setup:db
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

## Available Commands

- `npm run docker:up` - Start PostgreSQL container in background
- `npm run docker:down` - Stop and remove containers
- `npm run docker:logs` - View PostgreSQL container logs
- `npm run setup:db` - Complete database setup (start container + migrate + seed)

## Database Configuration

- **Host:** localhost
- **Port:** 5432
- **Database:** manthancourse
- **Username:** postgres
- **Password:** password

## Troubleshooting

If you encounter connection issues:

1. Make sure Docker is running
2. Check if the container is running: `docker ps`
3. View container logs: `npm run docker:logs`
4. Restart the container: `npm run docker:down && npm run docker:up`

## Data Persistence

The PostgreSQL data is persisted in a Docker volume named `postgres_data`. This means your data will survive container restarts.

To completely reset the database:
```bash
npm run docker:down
docker volume rm manthancourse_postgres_data
npm run setup:db
```
