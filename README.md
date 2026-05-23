# RecipeBook App 🍳

A modern, responsive React application for managing your favourite recipes. Built with Vite, React, Redux, and JSON Server.

## Features ✨

- **Authentication System:** Secure login and registration flow (using `localStorage`).
- **Recipe Management:** Create, read, update, and delete (CRUD) recipes.
- **Filtering & Sorting:** Filter recipes by Category and Dietary preference, and sort by date or name.
- **Modern UI:** Premium dark mode aesthetic with smooth animations and responsive design.
- **State Management:** Powered by Redux and Redux Thunk for asynchronous actions.
- **Mock Backend:** Uses `json-server` to mock a REST API for recipe data.

## Tech Stack 🛠️

- **Frontend Framework:** React (bootstrapped with Vite)
- **State Management:** Redux & Redux Thunk
- **Routing:** React Router v6
- **Styling:** Vanilla CSS (Custom Design System) + Bootstrap (Grid & Utilities)
- **Mock Backend:** JSON Server

## Prerequisites 📦

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

## Getting Started 🚀

Follow these steps to run the project locally. You will need to start both the React frontend and the JSON Server backend.

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Backend (JSON Server)

Open a terminal and run the following command to start the mock database on `http://localhost:3001`:

```bash
npm run server
```

### 3. Start the Frontend (Vite)

Open a **second terminal window** and run the following command to start the React app:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

## Usage 💡

1. **Register:** Create a new account on the registration page.
2. **Login:** Use your newly created credentials to log in.
   *(Note: You can also use the pre-configured accounts: `admin` / `password123` or `chef` / `recipe456`)*
3. **Explore:** Browse recipes, add your own, or edit/delete them.

## Project Structure 📂

```
src/
├── components/      # React components (Navbar, Login, RecipeList, etc.)
├── store/           # Redux store, actions, and reducers
├── App.jsx          # Root component and Routes
├── main.jsx         # Application entry point
├── index.css        # Global styles and custom design system
└── ...
```

---
Built with ❤️ using React & Redux.
