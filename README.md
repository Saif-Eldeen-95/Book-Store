# Order Processing System

A full-stack online bookstore application built to manage book sales, customer orders, inventory, and publisher replenishment.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Pure CSS |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Frontend tooling | Vite |
| Backend database driver | mysql2 |

> **Frontend decision:** The project uses plain JavaScript (not TypeScript) and custom CSS (not Bootstrap or another CSS framework) to keep development simple and consistent.

## Dependencies and Versions

The versions below reflect the dependencies currently declared in the project manifests. The frontend dependency list will be cleaned up to match the agreed React + JavaScript + Pure CSS stack as the frontend setup is updated.

### Frontend (`Front-End/package.json`)

**Core dependencies**
- `react`: `^19.3.1`
- `react-dom`: `^19.3.1`
- `react-router-dom`: `^7.18.7`

**Development dependencies currently declared**
- `vite`: `^8.4.0`
- `@vitejs/plugin-react`: `^6.3.0`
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
│   ├── bookstore_ddl.sql
│   ├── triggers.sql
│   └── sample_data.sql
│
├── Front-End/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Database Schema

Defined in `Database/bookstore_ddl.sql` (10 tables).

| Table | Stores | Keys and main constraints |
|---|---|---|
| `publisher` | Name, address, phone number | PK `pub_id`; unique name |
| `book` | ISBN, title, publication year, price, category, stock, threshold | PK `isbn`; FK to `publisher`; ISBN format, year 1850-2026, price > 0, stock and threshold >= 0; category is one of Science, Art, Religion, History, Geography |
| `authors` | Author names | PK `auth_id` |
| `book_author` | Authors of each book (many-to-many) | PK (`book_isbn`, `auth_id`) |
| `users` | Admin and customer accounts, password hash, contact details, address, card | PK `user_id`; unique username and email; role is Admin or Customer; customers need a shipping address; card number and expiry date go together |
| `cart` | Books in a customer's cart | PK (`user_id`, `book_isbn`); quantity > 0 |
| `customer_order` | Customer sales orders | PK `corder_id`; FK to `users` |
| `cust_order_item` | Books in each order, with the price at purchase time | PK (`corder_id`, `book_isbn`); quantity > 0 |
| `publisher_order` | Replenishment orders and their status (Pending / Confirmed) | PK `porder_id`; FK to `publisher` and to the confirming admin |
| `pub_order_item` | Books in each replenishment order | PK (`porder_id`, `book_isbn`); quantity > 0 |

Indexes: book title, book category, author name and customer order date.

## Triggers

Defined in `Database/triggers.sql`.

| Trigger | What it does |
|---|---|
| `trg_book_before_update` | Rejects an update that makes stock negative |
| `trg_book_after_update` | Orders 20 copies from the publisher when stock drops below the threshold |
| `trg_porder_before_insert` | Requires new publisher orders to be Pending |
| `trg_porder_before_update` | Allows only an admin to confirm, and locks confirmed orders |
| `trg_porder_after_update` | Adds the ordered quantity to stock on confirmation |
| `trg_poi_before_insert` | Checks that the ordered book belongs to the order's publisher |
| `trg_cart_before_insert` | Allows only customers to have a cart |
| `trg_corder_before_insert` | Requires a customer with an unexpired card to place an order |
| `trg_coi_before_insert` | Saves the book's current price on the order item |
| `trg_coi_after_insert` | Deducts the purchased quantity from stock |

## Frontend Pages

The frontend currently runs on temporary mock data (`Front-End/src/api/`); the backend is not connected yet.

### Guest
- **Log in:** signs in and opens the admin or customer home page.
- **Sign up:** creates a new customer account.

### Admin
- **Add Book:** adds a book with its authors, publisher and stock threshold.
- **Modify Books:** searches for a book and updates its details or quantity.
- **Publisher Orders:** lists pending replenishment orders and confirms them.
- **Search Books:** searches books and shows their details and availability.
- **Reports:** total sales in a period, top 5 customers (last 3 months), top 3 books per category, times a book was ordered, and pending publisher orders.

### Customer
- **Search Books:** searches books and adds them to the cart.
- **Shopping Cart:** shows prices and the total, removes books and checks out with a credit card.
- **My Orders:** shows past orders in detail.
- **My Profile:** edits personal information and password.

Logging out empties the customer's cart.

## Development Workflow

The project follows this agreed implementation order:

1. Finalize and review the complete database schema.
2. Build the frontend using React, JavaScript, Pure CSS, and temporary mock data.
3. Implement the backend with Express.js, ensuring API request and response structures match what the frontend expects.
4. Integrate the frontend with the backend APIs and test the complete system.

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

> **Note:** This repository is currently under development. Some application features and database scripts may not yet be implemented. The frontend file structure above represents the agreed JavaScript-based target structure; update the actual frontend scaffold and package manifest accordingly when frontend development begins.