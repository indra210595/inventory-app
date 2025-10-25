# Inventory Management App

A **Full-Stack Inventory Management System** built with **Node.js**, **Express**, **PostgreSQL**, **React**, **Material UI**, and **JWT Authentication**.  
This app helps manage products, track stock movements, and record transactions (in/out) efficiently.

---

## Tech Stack

**Frontend:**
- React (Vite)
- Material UI (MUI)
- Axios
- React Router DOM
- React Toastify
- Recharts, MUI DataGrid

**Backend:**
- Node.js
- Express.js
- PostgreSQL (native pg client)
- JWT Authentication
- Joi Validation
- CORS & dotenv

---

## Features

### Authentication
- Register & Login with JWT
- Protected routes (frontend & backend)

### Product Management
- CRUD (Create, Read, Update, Delete)
- Product list with pagination & search
- Form validation using Joi

### Transaction Management
- Record **Stock In / Stock Out**
- Delete transaction
- *Note:* Transactions cannot be edited once created (for audit and data consistency)
- Automatic stock updates in product list
- Transaction history table with color-coded types
- Date & type filters for easy tracking

### Dashboard Overview
- Total products
- Total stock in/out summary
- Quick insights for admin

---

## 🗂️ Project Structure

### Backend
```
backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── validations/
│   └── server.js
└── package.json
```

### Frontend
```
frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── api/
│   ├── utils/
│   └── main.jsx
└── package.json
```

---

## Setup Instructions

### Clone the repository
```bash
git clone https://github.com/indra210595/inventory-app.git
cd inventory-app
```

### Install dependencies
```bash
cd backend && npm install
cd ../frontend && npm install
```

### Configure environment variables
Create a `.env` file inside the backend folder:
```
DATABASE_URL=postgresql://user:password@localhost:5432/inventorydb
DB_USER=''
DB_HOST=''
DB_NAME=''
DB_PASSWORD=''
DB_PORT=''
SERVER_PORT='
JWT_KEY=''
```

### Run the project
```bash
# Backend
cd backend
npm run dev

# Frontend
cd frontend
npm run dev
```

App will be available at:
**Frontend:** http://localhost:5173  
**Backend API:** http://localhost:5000

---

## Example Accounts
| Role | Email | Password |
|------|--------|-----------|
| Admin | admin@example.com | 123456 |

---

## Preview
- Register
![Register](./assets/register.png)

- Login
![Login](./assets/login.png)

- Dashboard
![Dashboard](./assets/dashboard.png)

- Master Kategori
![Master_kategori](./assets/master_kategori.png)
-- Add
![Master_kategori](./assets/master_kategori_add.png)
-- Edit
![Master_kategori](./assets/master_kategori_edit.png)

- Master Supplier
![Master_supplier](./assets/master_supplier.png)
-- Add
![Master_supplier](./assets/master_supplier_add.png)
-- Edit
![Master_supplier](./assets/master_supplier_edit.png)

- Master Barang
![Master_barang](./assets/master_barang.png)
-- Add
![Master_barang](./assets/master_barang_add.png)
-- Edit
![Master_barang](./assets/master_barang_edit.png)

- Transaksi Stok
![Transaksi_stok](./assets/transaksi_stok.png)
-- Add
![Transaksi_stok](./assets/transaksi_stok_add.png)
-- Delete
![Transaksi_stok](./assets/transaksi_stok_delete.png)


---

## Author
**Indra Sadikin**  
Fullstack Developer | Data Enthusiast  
💻 [Portfolio](https://github.com/indra210595)
