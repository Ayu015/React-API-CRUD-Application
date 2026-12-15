# React API CRUD Application

A simple user-management application built with **React**, **Vite**, **Tailwind CSS**, **React Router**, and **JSON Server**. It demonstrates the four fundamental CRUD operations through a clean table-based interface and separate add/edit forms.

## Features

- **Read users** — fetch and display user records in a responsive table.
- **Create users** — add a user with name, age, and email.
- **Update users** — open an edit page using a dynamic route and save changes.
- **Delete users** — remove a selected user from the API.
- **Client-side routing** — navigate between the user list, add-user, and edit-user pages.
- **Tailwind CSS styling** — responsive layout, table styling, and interactive buttons.
- **Sequential-looking IDs** — the current add-user flow calculates the next numeric ID from existing records and submits it to JSON Server. This is suitable for a local learning/demo app, not a concurrent production backend.

## Tech Stack

- React
- Vite
- JavaScript (ES modules)
- Tailwind CSS
- React Router
- Fetch API
- JSON Server (local mock REST API)

## Project Structure

```text
React-API-CRUD-Application/
├── api/
│   ├── db.json
│   └── package.json
│
├── Using Api for CRUD application/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── data.jsx
│   │   ├── addData.jsx
│   │   ├── editUser.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── LICENSE
└── README.md
```

> Folder names may be adjusted to match your local project layout. Keep the API and frontend folders in the same project root, or update the commands below to match their locations.

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/Ayu015/React-API-CRUD-Application.git
cd React-API-CRUD-Application
```

### 2. Install and start the JSON Server API

Open a terminal in the `api` directory:

```bash
cd api
npm install
npx json-server --watch db.json --port 3000
```

The API should be available at:

```text
http://localhost:3000/users
```

Keep this terminal running.

### 3. Install and start the React frontend

Open a second terminal in the frontend directory:

```bash
cd "Using Api for CRUD application"
npm install
npm run dev
```

Open the local URL printed by Vite, usually:

```text
http://localhost:5173
```

## Available Routes

| Route | Description |
|---|---|
| `/` | Displays the user list |
| `/add` | Opens the add-user form |
| `/edit/:id` | Opens the edit form for the selected user |

## API Endpoints

The application uses the following JSON Server endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/users` | Retrieve all users |
| `GET` | `/users/:id` | Retrieve one user |
| `POST` | `/users` | Create a user |
| `PUT` | `/users/:id` | Replace/update a user record |
| `DELETE` | `/users/:id` | Delete a user |

Each user record contains:

```json
{
  "id": "1",
  "name": "Sample User",
  "age": 25,
  "email": "sample@example.com"
}
```

## Notes

- JSON Server is used as a mock backend for learning and demonstration; it is not a production database.
- The sequential ID calculation happens in the frontend for this demo. In a real application, IDs should be generated and validated by the backend/database to avoid collisions when multiple requests happen at the same time.
- Use fictional/sample names and email addresses in the public repository. Do not publish personal or private user data.
- If your local frontend or API folder names differ, adjust the `cd` commands accordingly.

## Author

**Ayush Singh**

GitHub: [@Ayu015](https://github.com/Ayu015)

## License

This project is provided under a **proprietary, all-rights-reserved license**. Copyright belongs to Ayush Singh. Viewing the public repository does not grant permission to copy, modify, redistribute, or use the project commercially. See the [`LICENSE`](LICENSE) file for the full terms. Written permission from the copyright holder is required for uses not expressly permitted there.
