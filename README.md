# Order Processing System

A full-stack online bookstore application built to manage book sales, customer orders, inventory, and publisher replenishment.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, TypeScript, Bootstrap 5, React Bootstrap |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Frontend tooling | Vite, TypeScript, Oxlint |
| Backend database driver | mysql2 |

## Dependencies and Versions

Versions below are the versions/ranges currently declared in the project's `package.json` files.

### Frontend (`Front-End/package.json`)

**Dependencies**
- `react`: `^19.3.1`
- `react-dom`: `^19.3.1`
- `react-router-dom`: `^7.18.7`
- `bootstrap`: `^5.3.9`
- `react-bootstrap`: `^2.10.10`

**Development dependencies**
- `typescript`: `~7.0.2`
- `vite`: `^8.4.0`
- `@vitejs/plugin-react`: `^6.3.0`
- `@types/node`: `^26.6.6`
- `@types/react`: `^19.3.0`
- `@types/react-dom`: `^19.3.0`
- `oxlint`: `^1.94.0`

### Backend (`Back-End/package.json`)

**Dependencies**
- `express`: `^5.3.0`
- `mysql2`: `^3.26.4`
- `cors`: `^2.8.6`
- `dotenv`: `^18.0.10`

**Development dependencies**
- `nodemon`: `^3.1.11`

The exact installed dependency versions are recorded in the frontend and backend `package-lock.json` files.

## Project Structure

```text
Order_Processing_System/
├── Back-End/
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── Database/
│   ├── shema.sql
│   ├── triggers.sql
│   └── sample_data.sql
│
├── Front-End/
│   ├── public/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── .gitignore
└── README.md
```

## Features

The system is designed to provide the following functionality:

### Customer Features
- Create an account, log in, and manage a personal profile.
- Browse and search the available books.
- Add books to a shopping cart and manage cart items.
- Place orders through a checkout process with credit-card information validation.
- View previous orders and their details.

### Bookstore Administration
- Manage books, authors, publishers, categories, and book information.
- Monitor book stock and prevent inventory quantities from becoming negative.
- Automatically create publisher replenishment orders when a book's stock falls below its reorder threshold.
- Confirm received publisher orders and update the available stock.
- View reports, including:
  - Total sales within a selected period.
  - The top five customers over the last three months.
  - The top three best-selling books in each category.
  - The number of replenishment orders for each book.
  - Pending orders sent to publishers.

### Database Management
- Store and relate customer, book, publisher, sales-order, and inventory data in MySQL.
- Enforce data integrity through database constraints and triggers.
- Maintain sample data for development and testing.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Saif-Eldeen-95/Order_Processing_System.git
cd Order_Processing_System
```

Install and run the frontend:

```bash
cd Front-End
npm install
npm run dev
```

Install and run the backend in a separate terminal:

```bash
cd Back-End
npm install
npm run dev
```

Configure the database connection using environment variables in a local `.env` file in the backend directory. Create the MySQL database and execute the SQL scripts in the `Database` directory.

> **Note:** This repository is currently under development. Some application features and database scripts may not yet be implemented.
