# Qevora Helpdesk

A full-stack helpdesk application for creating, managing, and tracking customer support tickets through a clean web interface.

<p align="center">
  <strong>React · Vite · Tailwind CSS · Node.js · Express · MongoDB</strong>
</p>

---

## Overview

Qevora Helpdesk brings user authentication and ticket management together in one web application. Users can create support tickets, review ticket information, and manage ticket records through a dashboard.

The project is built with a React frontend and an Express REST API backed by MongoDB.

## Project Founder & Developer

**Suraj Khan** — Founder & Developer of Qevora Helpdesk.

Qevora Helpdesk is an independently developed software project created and maintained under the repository owner's direction.

- **Project:** Qevora Helpdesk
- **Role:** Founder & Developer
- **Source code:** [GitHub Repository](https://github.com/surajkhan-dev/qevora-helpdesk)

## Current Features

- User registration and login.
- Password hashing with bcryptjs.
- JWT-based authentication and a current-user endpoint.
- Frontend protected routes for authenticated areas.
- Public Home and About pages.
- Ticket creation with subject, category, priority, and description.
- Ticket dashboard with search, filtering, sorting, and pagination.
- Ticket details and ticket editing pages.
- Ticket status values: `Open`, `In Progress`, and `Resolved`.
- Ticket priority values: `Low`, `Medium`, and `High`.
- Shared application layout with navigation and footer.

> **Implementation note:** The current user model supports `customer` and `admin` roles. The ticket API routes are not yet protected by the backend authentication middleware, and ticket records do not yet store an owner reference. Frontend route protection does not replace API authorization. The application should therefore be treated as an active development project, not as a production-secure helpdesk system.

## Technology Stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| HTTP client | Axios |
| Icons | Lucide React |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password security | bcryptjs |
| Deployment configuration | Vercel configuration included |

## Repository Structure

```text
qevora-helpdesk/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── layouts/
│   │   │   └── MainLayout.jsx
│   │   ├── pages/
│   │   │   ├── About.jsx
│   │   │   ├── CreateTicket.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EditTicket.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── TicketDetails.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── ticketService.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── ticketController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Ticket.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── ticketRoutes.js
│   ├── server.js
│   └── package.json
├── docs/
│   └── Qevora_Founder_Developer_Certificate.pdf
├── .gitignore
├── README.md
├── vercel.json
└── QEVORA_PROJECT_BLUEPRINT.md
```

## Getting Started

### Prerequisites

Make sure the following are installed and available:

- Node.js (LTS version recommended)
- npm
- MongoDB database (local MongoDB or MongoDB Atlas)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/surajkhan-dev/qevora-helpdesk.git
cd qevora-helpdesk
```

### 2. Install backend dependencies

Open a terminal in the project root and run:

```bash
cd server
npm install
```

### 3. Configure backend environment variables

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=1d
```

Replace the database URI and JWT secret with your own values. Keep this file private and never commit it to Git.

### 4. Install frontend dependencies

Open a second terminal from the project root:

```bash
cd client
npm install
```

### 5. Configure the frontend API URL

Create a `.env.local` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

The frontend uses this value as the API base URL. If it is omitted, the application defaults to `http://localhost:5000/api`.

### 6. Run the application

Start the backend in the first terminal:

```bash
cd server
npm run dev
```

Start the frontend in the second terminal:

```bash
cd client
npm run dev
```

Vite will display the local frontend URL in the terminal (commonly `http://localhost:5173`). The backend uses the configured `PORT` value (5000 by default).

## Available Scripts

### Frontend — `client/`

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Creates a production frontend build in `dist/`. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs ESLint checks. |

### Backend — `server/`

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the API server with Nodemon. |
| `npm start` | Starts the API server with Node.js. |

## API Routes

The Express application mounts the following route groups:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/` | API welcome/health response |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Return the authenticated user |
| POST | `/api/tickets` | Create a ticket |
| GET | `/api/tickets` | Retrieve the ticket list |
| GET | `/api/tickets/:id` | Retrieve a ticket |
| PUT | `/api/tickets/:id` | Update a ticket |
| DELETE | `/api/tickets/:id` | Delete a ticket |

The `/api/auth/me` endpoint uses the existing JWT authentication middleware. Ticket route authorization is not yet enforced at the backend; see the implementation note above.

## Environment Variables

| Variable | Location | Required | Description |
| --- | --- | --- | --- |
| `MONGODB_URI` | `server/.env` | Yes | MongoDB connection string |
| `JWT_SECRET` | `server/.env` | Yes | Secret used to sign and verify JWTs |
| `JWT_EXPIRES_IN` | `server/.env` | No | Token lifetime; defaults to `1d` |
| `PORT` | `server/.env` | No | API server port; defaults to `5000` |
| `VITE_API_URL` | `client/.env.local` | No | API base URL; defaults to `http://localhost:5000/api` |

Do not publish real credentials, database connection strings, or private tokens in source code, screenshots, issues, or commit history.

## Application Design

Qevora uses a navy-and-teal visual identity:

- **Primary navy:** `#14213D`
- **Accent teal:** `#2DD4BF`

The interface is organized around a shared application layout, reusable navigation elements, and dedicated pages for authentication and ticket workflows.

## Deployment Configuration

A `vercel.json` configuration file is included in the repository. It defines the client and server services and routes `/api/*` requests to the backend service.

Deployment still requires the appropriate project settings and environment variables to be configured in the hosting platform. The presence of deployment configuration does not by itself indicate that a production deployment is active or fully verified.

## Project Documentation

- [Qevora Founder & Developer Certificate](./docs/Qevora_Founder_Developer_Certificate.pdf)
- [QEVORA_PROJECT_BLUEPRINT.md](./QEVORA_PROJECT_BLUEPRINT.md) — detailed internal project specification and implementation baseline.

## Contributing

Contributions and constructive feedback are welcome. Please keep changes focused, follow the existing project conventions, and verify relevant functionality before submitting changes.

For significant changes, describe the purpose, affected areas, and any testing performed.

## License

No open-source license has been specified for this repository. All rights remain with the repository owner unless a license is added.
