# Student Management System

A beginner-friendly Student Management System built with **React 19**, **Vite**, **Tailwind CSS 4**, **React Router**, and **JSON Server**. The project is being developed incrementally to practise frontend development, React state management, routing, API integration, and JavaScript array methods.

> **Project status:** Frontend CRUD, search, age filtering, and the first version of the dashboard are implemented. Dashboard loading/error UI and several enhancements are still in progress.

## Features

### Student Management

- **View students:** Retrieve student records from the JSON Server API and display them in a table.
- **Add students:** Create a student record with name, age, and email.
- **Edit students:** Load a record by its ID and update its details.
- **Delete students:** Delete a record after a confirmation prompt.
- **Form validation:** Validate name, age, and email before submitting forms.

### Student List

- Search records by student name or email.
- Filter records by age:
  - All ages
  - Below 18
  - 18 and above
- Show a loading message while the list is being fetched.
- Show an error message and a retry action if the API request fails.
- Show an empty-state message when there are no students or no matching search results.

### Dashboard

- Dashboard is the intended landing page (`/`).
- Statistic cards display:
  - Total students
  - Students below 18
  - Students aged 18 and above
  - Average age
- Statistics are calculated from records retrieved from the API using JavaScript array operations such as `length`, `filter()`, and `reduce()`.
- Quick actions link to the Add Student and Student List pages.

> The dashboard retrieves student data and calculates the statistics. Dashboard-specific loading, error, and empty-state presentation can be added as a follow-up improvement.

## Tech Stack

| Technology | Usage |
|---|---|
| HTML | Application markup |
| CSS | Additional styling |
| Tailwind CSS 4 | Utility-first styling |
| JavaScript (ES modules) | Application logic and data operations |
| React 19 | Component-based user interface |
| Vite | Frontend development server and build tool |
| React Router | Client-side page navigation |
| Fetch API | HTTP requests from the React app |
| JSON Server 0.17 | Local mock REST API and JSON data storage |

## Project Structure

The repository currently keeps the API and frontend in separate folders:

```text
crud using json data/
│
├── api/
│   ├── data/
│   │   └── db.json
│   ├── package.json
│   └── package-lock.json
│
├── Using Api for CRUD application/
│   ├── public/
│   ├── src/
│   │   ├── css/
│   │   │   └── index.css
│   │   ├── functions/
│   │   │   ├── addData.jsx
│   │   │   └── editUser.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   └── data.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── LICENSE
└── README.md
```

The `Dashboard.jsx` file was added during the dashboard work. If your local folder names or files differ, update the tree above to reflect your current repository.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (an LTS release is recommended)
- npm (included with Node.js)

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd "crud using json data"
```

Replace `<your-repository-url>` with your Git repository URL.

### 2. Install and start the JSON Server API

Open a terminal in the `api` directory:

```bash
cd api
npm install
npx json-server --watch data/db.json --port 3000
```

Keep this terminal running. The users endpoint should be available at:

```text
http://localhost:3000/users
```

### 3. Install and start the React frontend

Open a **second terminal** from the project root:

```bash
cd "Using Api for CRUD application"
npm install
npm run dev
```

Open the local address printed by Vite, usually:

```text
http://localhost:5173
```

Both the JSON Server and Vite development server must be running while using the application.

## Application Routes

The intended route setup is:

| Route | Page | Description |
|---|---|---|
| `/` | Dashboard | Main landing page with student statistics |
| `/users` | Student List | View, search, filter, edit, and delete student records |
| `/add` | Add Student | Open the student creation form |
| `/edit/:id` | Edit Student | Edit the student identified by the route parameter |

Make sure the route path in `App.jsx` matches the destination used by each `<Link>` or `navigate()` call. For example, if the Student List route is `/users`, the Dashboard's “View All Students” link should also point to `/users`.

`BrowserRouter` should wrap the app once in `main.jsx`; do not add another `BrowserRouter` inside `App.jsx` or page components.

## API Endpoints

The frontend communicates with the local JSON Server resource `users`:

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `http://localhost:3000/users` | Retrieve all student records |
| `GET` | `http://localhost:3000/users/:id` | Retrieve one record |
| `POST` | `http://localhost:3000/users` | Add a student |
| `PUT` | `http://localhost:3000/users/:id` | Update a student |
| `DELETE` | `http://localhost:3000/users/:id` | Delete a student |

### Student record example

```json
{
  "id": "1",
  "name": "Sample Student",
  "age": 21,
  "email": "student@example.com"
}
```

The JSON Server database is stored in `api/data/db.json` under the `users` property.

## React and JavaScript Concepts Practised

- Functional components and reusable components
- Props for passing data to child components
- `useState` for managing component state
- `useEffect` for fetching data when a page loads
- React Router routes, links, dynamic route parameters, and navigation
- Controlled form inputs and validation
- Fetch API with `async`/`await`
- `try`, `catch`, and `finally` for API error handling
- Conditional rendering for loading, error, and empty states
- `map()` for rendering lists
- `filter()` for search, age filtering, and dashboard statistics
- `reduce()` for calculating the total age used in the average-age statistic
- Derived values calculated from API data

## Notes and Limitations

- JSON Server is a **mock backend for learning and local development**, not a production backend.
- The frontend currently calls `http://localhost:3000/users` directly. For deployment, configure the API base URL appropriately.
- Client-side validation improves usability, but a real backend must validate all incoming data independently.
- The project does not yet use a production database, authentication, authorization, or a Node.js/Express backend.
- Ensure the frontend's route paths and navigation links match exactly.
- Use fictional/sample records in a public repository. Remove personal or private information from `api/data/db.json` before publishing.

## Planned Improvements

- Complete loading, error, and empty-state UI on the Dashboard.
- Add a recent students section to the Dashboard.
- Add pagination to the Student List.
- Improve API request handling and extract reusable API functions.
- Add a Node.js and Express backend with a SQL database after the frontend work is complete.
- Add automated tests and deployment configuration.

## Author

**Ayush Singh**

GitHub: [@Ayu015](https://github.com/Ayu015)

## License

See the [`LICENSE`](LICENSE) file for the terms applicable to this project.
