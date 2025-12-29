# Playmanity – Gaming Store Web Application (API-based)

## Project Overview
Playmanity is a web-based gaming store application that demonstrates the use of a **server-side API** to deliver dynamic content to a frontend website.  
The main goal of the project is to show how a product catalog can be **retrieved from a server (API)** instead of being hardcoded, and how basic **CRUD operations** and **authentication** can be implemented.

The project follows a **client–server architecture**, where:
- The frontend (HTML/CSS/JavaScript) consumes data from the API
- The backend (Node.js + Express) exposes REST endpoints

---

## Project Goals
- Implement a **real REST API**
- Load the product catalog dynamically from the server
- Demonstrate **CRUD operations** (Create, Read, Update, Delete)
- Implement a simple **login system**
- Separate frontend and backend logic
- Follow REST principles using JSON over HTTP

---

## Technologies Used
- **Node.js**
- **Express.js**
- **HTML / CSS / JavaScript**
- **Fetch API**
- **express-session** (authentication)
- **JSON file storage** (products.json)

---

## Application Features

### Frontend
- Login page
- Home page
- Store page
- Shopping cart
- Dynamic product rendering from API

### Backend (API)
- Authentication (login/logout)
- Product catalog API
- CRUD operations on products
- Session-based authorization

---

## API Endpoints

### Authentication
- `POST /api/login` – Login with username and password
- `POST /api/logout` – Logout
- `GET /api/me` – Get current logged-in user

### Products (CRUD)
- `GET /api/products` – Get all products
- `GET /api/products/:id` – Get one product
- `POST /api/products` – Create product (admin only)
- `PUT /api/products/:id` – Update product (admin only)
- `DELETE /api/products/:id` – Delete product (admin only)

All data is exchanged in **JSON format**.

---

## Project Structure

