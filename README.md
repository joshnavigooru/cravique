# Cravique

Online food ordering web application built with React, TypeScript, Express, and MySQL.

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Motion, Lucide Icons
- **Backend:** Express, TypeScript (`tsx`), `mysql2`
- **Database:** MySQL 8.0 (`database/schema.sql`)

## Setup & Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure MySQL in `.env` (copy from `.env.example`):
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=cravique
   ```
3. Start both the MySQL-backed API server and the Vite frontend:
   ```bash
   npm run dev
   ```
   (If setting up a fresh database, import `database/schema.sql` first.)

4. Open `http://localhost:3000` in your browser.
