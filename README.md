# Qevora Helpdesk

A full-stack customer support ticket management application built with React, Node.js, Express, and MongoDB. Qevora provides authenticated users with a workspace to create, view, update, and track support tickets.

<p align="center">
  <strong>React 19 · Vite · Tailwind CSS · Node.js · Express · MongoDB</strong>
</p>

<p align="center">
  <a href="https://github.com/surajkhan-dev/qevora-helpdesk">GitHub Repository</a>
</p>

---

## Overview

Qevora Helpdesk is an independently developed full-stack web application focused on simplifying support-ticket workflows. It combines a React-based user interface with a REST API powered by Express and MongoDB.

The current version includes user authentication, protected application routes, ticket ownership, ticket lifecycle management, dashboard tools, profile management, and a password-recovery workflow.

The project is an MVP and a foundation for future improvements such as dedicated support-agent tools, expanded administration, ticket conversations, and reporting.

## Project Founder & Developer

**Suraj Khan** — Founder & Developer

Qevora Helpdesk is an independently developed software project.

- **Project:** Qevora Helpdesk
- **Role:** Founder & Developer
- **Repository:** [surajkhan-dev/qevora-helpdesk](https://github.com/surajkhan-dev/qevora-helpdesk)

## Features

### Authentication & Account

- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected frontend routes and authenticated API endpoints.
- Current-user profile retrieval and profile name update.
- Forgot-password and reset-password flow using time-limited, hashed reset tokens.
- Email delivery for password reset through Resend when configured.

### Ticket Management

- Create support tickets with subject, category, priority, and description.
- View ticket details and update ticket information.
- Delete tickets.
- Ticket statuses: `Open`, `In Progress`, and `Resolved`.
- Ticket priorities: `Low`, `Medium`, and `High`.
- Ticket ownership is recorded when a ticket is created.
- Customers can access their own tickets; administrators can access all tickets.
- Ticket status changes are restricted to administrators by the API controller.

### Dashboard & User Interface

- Dashboard with ticket statistics.
- Search, status and priority filters, sorting, and pagination.
- Responsive application layout with navigation and footer.
- Public Home, About, Contact, and Careers pages.
- Login, registration, password recovery, ticket, and profile screens.

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Vite |
| Styling | Tailwind CSS v4 |
| Routing | React Router |
| HTTP client | Axios |
| Icons | Lucide React |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password hashing | bcryptjs |
| Password reset email | Resend |
| Deployment configuration | Vercel |

## Application Architecture

The application is organized as a client-server project:

- **Client:** React single-page application responsible for the user interface and navigation.
- **Server:** Express REST API responsible for authentication, authorization, ticket operations, and database communication.
- **Database:** MongoDB accessed through Mongoose models.
- **Authentication flow:** The API issues JWTs after successful registration or login. The frontend sends the token as a Bearer token when calling protected endpoints.

### Repository Structure

```text
qevora-helpdesk/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── context/
│       ├── layouts/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── docs/
├── .gitignore
├── README.md
├── QEVORA_PROJECT_BLUEPRINT.md
└── vercel.json
```

## Getting Started

### Prerequisites

Install the following before running the project:

- Node.js (LTS recommended)
- npm
- Git
- A MongoDB database (local MongoDB or MongoDB Atlas)

### 1. Clone the repository

```bash
git clone https://github.com/surajkhan-dev/qevora-helpdesk.git
cd qevora-helpdesk
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure backend environment variables

Create a `.env` file inside the `server/` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
RESEND_API_KEY=your_resend_api_key
```

Notes:

- `MONGODB_URI` and `JWT_SECRET` are required for the API to operate.
- `PORT` is optional and defaults to `5000`.
- `JWT_EXPIRES_IN` is optional and defaults to `1d`.
- `CLIENT_URL` is used to construct password-reset links and defaults to `http://localhost:5173`.
- `RESEND_API_KEY` is needed for the password-reset email workflow.
- Keep all secrets private. Never commit real environment files or credentials.

### 4. Start the backend

From the `server/` directory:

```bash
npm run dev
```

The API starts on the configured port (5000 by default).

### 5. Install frontend dependencies

Open a second terminal from the project root:

```bash
cd client
npm install
```

### 6. Configure the frontend API URL

Create a `.env.local` file inside `client/`:

```env
VITE_API_URL=http://localhost:5000/api
```

If this variable is omitted, the frontend uses `http://localhost:5000/api`.

### 7. Start the frontend

From the `client/` directory:

```bash
npm run dev
```

Vite prints the local development URL in the terminal (usually `http://localhost:5173`).

## Available Scripts

### Frontend (`client/`)

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Builds the frontend for production. |
| `npm run preview` | Serves the production build locally for preview. |
| `npm run lint` | Runs ESLint checks. |

### Backend (`server/`)

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the API using Nodemon. |
| `npm start` | Starts the API using Node.js. |

## API Reference

All ticket endpoints require a valid JWT Bearer token. The authenticated user's role and ticket ownership are checked by the backend.

### Authentication & Profile

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Register a customer account |
| POST | `/api/auth/login` | Public | Authenticate and receive a JWT |
| POST | `/api/auth/forgot-password` | Public | Request a password-reset email |
| POST | `/api/auth/reset-password/:token` | Public | Reset password using a valid reset token |
| GET | `/api/auth/me` | Authenticated | Retrieve the current user's profile |
| PUT | `/api/auth/me` | Authenticated | Update the current user's profile name |

### Tickets

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/api/tickets` | Authenticated | Create a ticket for the signed-in user |
| GET | `/api/tickets` | Authenticated | List tickets available to the signed-in user |
| GET | `/api/tickets/:id` | Authenticated | Retrieve an accessible ticket |
| PUT | `/api/tickets/:id` | Authenticated | Update an accessible ticket |
| DELETE | `/api/tickets/:id` | Authenticated | Delete an accessible ticket |

### API Health Check

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/` | Returns the API welcome/health response |

**Authorization behavior:** Customers can access tickets they created. Administrators can access tickets across the application. The current implementation has `customer` and `admin` user roles; a dedicated support-agent role and agent workspace are not currently implemented.

## Environment Variables

| Variable | File | Required | Description |
| --- | --- | --- | --- |
| `MONGODB_URI` | `server/.env` | Yes | MongoDB connection string |
| `JWT_SECRET` | `server/.env` | Yes | Secret used to sign and verify JWTs |
| `JWT_EXPIRES_IN` | `server/.env` | No | JWT lifetime; defaults to `1d` |
| `PORT` | `server/.env` | No | API port; defaults to `5000` |
| `CLIENT_URL` | `server/.env` | No | Frontend URL used in password-reset links |
| `RESEND_API_KEY` | `server/.env` | For email reset | Resend API key for password-reset email delivery |
| `VITE_API_URL` | `client/.env.local` | No | API base URL; defaults to `http://localhost:5000/api` |

Do not expose database credentials, JWT secrets, email-service keys, or other private configuration in source code, screenshots, issue reports, or public commits.

## Design Direction

Qevora uses a navy-and-teal brand identity:

- **Primary navy:** `#14213D`
- **Accent teal:** `#2DD4BF`

The interface uses a shared application layout and dedicated screens for authentication, ticket workflows, and account management.

## Deployment

The repository includes a `vercel.json` configuration for the client and server services. It routes `/api/*` requests to the backend service and other application routes to the frontend.

A deployment configuration file alone does not confirm that a deployment is live or fully operational. Hosting configuration, environment variables, database access, and production smoke tests must be verified in the target Vercel project.

## Current Scope & Future Improvements

Qevora is an MVP. The following capabilities are outside the current implemented scope and may be considered for future versions:

- Dedicated support-agent dashboard and ticket assignment.
- Expanded administrator workspace and user management.
- Ticket replies, conversation history, and internal notes.
- File attachments and knowledge-base articles.
- More advanced analytics, SLA tracking, and notifications.
- Automated backend and frontend test coverage.
- Additional production hardening, monitoring, and rate limiting.

## Project Documentation

- [Project Blueprint](./QEVORA_PROJECT_BLUEPRINT.md) — product direction, architecture, implementation baseline, and roadmap.
- [Founder & Developer Certificate](./docs/Qevora_Founder_Developer_Certificate.pdf)

## Contributing

Suggestions and constructive feedback are welcome. For proposed changes, explain the purpose, affected functionality, and verification performed. Keep contributions focused and consistent with the existing architecture.

## License

No open-source license has been specified for this repository. Unless a license is added, all rights remain with the repository owner.
