# Playmanity Gaming Store (React + TypeScript + API)

**Student:** Andrej Stojkovski  
**Course:** Internet Programming (Frontend Development)  
**Project:** Playmanity — Gaming Store Web Application  
**Tech:** React (Vite) + TypeScript + React Router + TailwindCSS + Node/Express API

---

## Overview

Playmanity is a modern single-page web application (SPA) for a gaming store.  
It uses **component-based architecture**, **client-side routing**, **state management**, and **real async API communication**.

The backend is a Node.js/Express REST API that provides:
- Product catalog (JSON)
- Session-based authentication (cookies)
- Protected endpoints for CRUD actions (admin)

The frontend is built with React + TypeScript and consumes the API through services.

---

## Features (Modern Frontend Requirements)

✅ **Component-based architecture**  
- `Layout`, `ProductCard`, `ProtectedRoute` and page components.

✅ **Client-side routing (SPA)**  
- React Router routes: `/login`, `/home`, `/store`, `/about`

✅ **State management patterns**  
- React state for cart, products, loading/error states, toast notifications.

✅ **Modern async handling**  
- `async/await`, error handling, real HTTP requests to the API.

✅ **Authentication using API + sessions**  
- Login calls `/api/login`  
- Session check calls `/api/me`  
- Logout calls `/api/logout`  
- Protected pages require a valid server session cookie.

---

## Project Structure

