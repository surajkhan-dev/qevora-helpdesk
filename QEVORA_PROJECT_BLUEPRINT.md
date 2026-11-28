# Qevora Helpdesk — Project Blueprint

> Product vision, current implementation baseline, architecture direction, and development roadmap.

**Repository:** [surajkhan-dev/qevora-helpdesk](https://github.com/surajkhan-dev/qevora-helpdesk)  
**Project type:** Full-stack customer support and ticket management platform  
**Current branch:** `main`  
**Document status:** Living project blueprint  
**Last reviewed:** 29 November 2026

---

## 1. Product Vision

**Qevora** is a modern helpdesk and customer support management platform designed to help organizations receive, organize, assign, track, and resolve customer support requests through one structured workspace.

The long-term goal is to evolve Qevora from a basic ticket CRUD application into a polished, secure, role-aware support operations platform. It should provide a clear experience for customers, an efficient workspace for support agents, and useful operational controls and visibility for administrators.

Qevora should prioritize:

- A clean, professional, responsive user experience.
- Reliable ticket lifecycle and ownership management.
- Secure authentication and server-enforced authorization.
- Clear separation of customer, agent, and administrator responsibilities.
- Maintainable code and a modular architecture.
- Useful operational visibility through dashboards, filters, and activity history.
- Production readiness through validation, testing, monitoring, and deployment discipline.

This document separates **what exists in the repository today** from **what is planned**. A roadmap item must not be considered implemented until its code is delivered and verified.

## 2. Product Goals

1. Give customers a straightforward way to create support tickets and follow their progress.
2. Give support agents a focused workspace to review, prioritize, update, and resolve assigned tickets.
3. Give administrators control over users, roles, ticket operations, and platform-level visibility.
4. Make ticket status, priority, ownership, and communication understandable at every stage.
5. Build a foundation that can grow without repeatedly rewriting the application.
6. Deliver a consistent, accessible experience across desktop, tablet, and mobile devices.

## 3. Intended User Roles

The following is the **target role model**. The current codebase has only `customer` and `admin` roles; the agent role and its permissions are planned.

| Role | Intended responsibilities |
|---|---|
| Customer | Register, sign in, create tickets, view their own tickets, add replies, and track progress. |
| Support Agent | View assigned or permitted tickets, communicate with customers, update status and priority, and resolve issues. |
| Administrator | Manage users and roles, oversee all tickets, assign agents, configure categories, and review platform activity. |

### Authorization principles

- Authentication must be enforced by the backend, not only by frontend route guards.
- Customers must only access tickets they own.
- Agents must only perform actions allowed by their assigned permissions.
- Administrative actions must be restricted to authorized administrators.
- The backend must validate ownership and permissions on every protected operation.

## 4. Current Technology Stack

### Frontend

- React
- Vite
- React Router
- Tailwind CSS
- Axios
- Lucide React icons

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs for password hashing

### Repository and deployment context

- GitHub repository for source control.
- Vercel deployment configuration is present in the repository.
- MongoDB Atlas has been used as the hosted database.
- Environment variables are used for deployment-specific configuration.

The stack above describes the current project direction. Additional services or infrastructure should only be introduced when a real requirement justifies them.

## 5. Current Implementation Baseline

The following items were found in the repository during the review on 29 November 2026.

### Implemented in the current codebase

- React/Vite frontend structure.
- Express API server and MongoDB connection setup.
- User registration and login endpoints.
- Password hashing with bcryptjs.
- JWT token generation and verification middleware.
- Current user endpoint used by the authentication context.
- Frontend authentication context with login, registration, logout, and loading state.
- Guest-only and protected frontend route wrappers.
- Public Home and About pages.
- Login and Register interfaces.
- Main layout with Navbar and Footer.
- Ticket creation interface.
- Ticket list/dashboard interface with client-side search, filtering, sorting, and pagination.
- Ticket details and edit page routes/components are referenced by the application router.
- Ticket model with subject, category, priority, description, status, and timestamps.
- Ticket API controller operations for create, list, retrieve, update, and delete.

### Current implementation limitations identified

These are important gaps in the reviewed code and should be addressed before treating the application as production-ready:

1. **Ticket routes are not protected:** the current ticket router does not apply the existing authentication middleware.
2. **Ticket ownership is not stored:** the current Ticket model does not contain a creator/owner reference.
3. **Ticket access is not role-scoped:** controller queries currently operate on the general ticket collection rather than enforcing per-user or per-role access.
4. **Role model is limited:** the current User model supports `customer` and `admin`; a support-agent role is not implemented.
5. **Ticket update permissions need enforcement:** the current update endpoint accepts request-body fields directly and does not implement role-specific field permissions.
6. **Input and error handling need strengthening:** request validation, consistent error responses, and safe handling of invalid database IDs should be standardized.
7. **Dashboard data is currently fetched as a general ticket list:** server-side filtering, pagination, and role-aware statistics are planned improvements.
8. **Testing and operational safeguards need expansion:** automated tests, structured logging, rate limiting, and production monitoring need to be established.
9. **UI styling needs a unified system:** several pages use different color choices and component treatments. The application needs one consistent design language.

These findings are based on the repository files reviewed; they are not claims about unpushed local changes.

## 6. Product Experience and Design Direction

Qevora should feel like a modern SaaS support product: confident, calm, clear, and efficient. The interface should be attractive without sacrificing readability or usability.

### Brand direction

The existing project identity uses:

- **Navy:** `#14213D` — primary brand color, headings, and strong surfaces.
- **Teal:** `#2DD4BF` — accent color for highlights and positive interaction states.

These are the established brand colors in the project. Indigo, violet, blue, and emerald treatments currently appear in some components; future UI work should consolidate these into a consistent token system rather than adding more unrelated colors.

### UI/UX standards

- Establish reusable design tokens for colors, typography, spacing, borders, radii, shadows, and focus states.
- Use consistent button, input, select, badge, card, modal, table, and navigation components.
- Design responsive layouts for mobile, tablet, and desktop.
- Include clear loading, empty, success, validation, and error states.
- Use meaningful status and priority indicators with accessible text labels.
- Provide keyboard navigation, visible focus states, and appropriate semantic HTML.
- Use animation sparingly for feedback and transitions; avoid effects that reduce clarity or performance.
- Keep dashboards information-dense but easy to scan.

## 7. Target Feature Set

The following capabilities are planned. Their order may be adjusted as implementation and testing reveal dependencies.

### A. Authentication and account management

- Complete backend protection for private API routes.
- Secure role assignment and role-aware authorization.
- Customer profile viewing and editing.
- Password change and password reset workflow.
- Email verification and account recovery.
- Session/token expiry and logout handling.
- Login rate limiting and abuse protection.

### B. Ticket lifecycle and management

- Store the ticket creator/owner reference.
- Generate a readable ticket reference number.
- Enforce ticket ownership and role-based access.
- Ticket status workflow: Open, In Progress, Pending, Resolved, and Closed.
- Priority levels: Low, Medium, High, and Critical.
- Ticket assignment to support agents.
- Ticket categories and configurable category management.
- Ticket due dates and SLA targets.
- Reopen and close workflows with clear rules.
- Server-side search, filtering, sorting, and pagination.
- Bulk actions for authorized staff.
- File attachments with file-type and size restrictions.

### C. Ticket conversation and activity

- Customer/agent replies on a ticket.
- Chronological conversation thread.
- Internal notes visible only to authorized staff.
- Ticket activity timeline and status history.
- Record assignment, priority, and status changes.
- Notifications for important ticket events.
- Email notifications for ticket creation, replies, assignment, and resolution.

### D. Customer workspace

- Customer dashboard showing their own ticket statistics.
- My Tickets list with search and filters.
- Ticket details with conversation history.
- Create-ticket form with helpful validation.
- Profile and account settings.
- Clear ticket progress and resolution information.

### E. Agent workspace

- Agent dashboard with assigned tickets.
- Unassigned ticket queue for authorized agents.
- Workload and ticket priority overview.
- Ticket assignment and reassignment.
- Reply and internal-note composer.
- Status and priority controls based on permissions.
- Personal activity and workload summaries.

### F. Administrator workspace

- Platform-wide dashboard and operational metrics.
- User list, search, filters, and account management.
- Assign and update user roles.
- Agent management and ticket assignment.
- Ticket oversight and escalation controls.
- Category and priority configuration.
- Audit log for sensitive administrative actions.
- Basic platform settings.

### G. Dashboard analytics and reporting

- Total, open, in-progress, pending, resolved, and closed ticket counts.
- Ticket volume over time.
- Ticket distribution by category and priority.
- Agent workload and resolution metrics.
- Average first-response and resolution time.
- Date-range filters.
- Exportable reports where appropriate.

### H. Notifications

- In-app notification center.
- Unread notification count.
- Mark-as-read and notification history.
- Email notifications for important ticket events.
- User notification preferences.

### I. Knowledge base and self-service

- Public help articles and FAQs.
- Categories and article search.
- Suggested articles when customers create tickets.
- Admin/agent article management.
- Future option to reduce repetitive support requests through self-service.

### J. Future enhancements

These are longer-term ideas and are not part of the initial implementation commitment:

- Real-time ticket updates using WebSockets or a suitable real-time service.
- Live agent/customer communication.
- Customer satisfaction feedback and ratings.
- Advanced SLA policies and escalation automation.
- Multi-organization or multi-tenant support, if the product requires it.
- API documentation and integrations.
- Optional AI-assisted ticket categorization or response suggestions, with human review.
- Optional mobile application using the backend API.

## 8. Target Architecture

The current application is a React client communicating with an Express API backed by MongoDB. The intended direction is to keep the architecture understandable and modular as the feature set grows.

### Frontend direction

Organize the client by clear responsibilities:

- `components/` — reusable UI components.
- `layouts/` — shared application layouts.
- `pages/` — route-level pages.
- `features/` — domain-focused ticket, auth, dashboard, admin, and notification modules as the application grows.
- `context/` — shared authentication or application state where appropriate.
- `services/` — API client and endpoint services.
- `hooks/` — reusable React hooks.
- `utils/` — small shared utilities.

Avoid premature abstraction. Introduce feature modules when they improve maintainability.

### Backend direction

Organize the server around clear responsibilities:

- `config/` — database and application configuration.
- `models/` — Mongoose schemas.
- `routes/` — API route definitions.
- `controllers/` — request/response handling.
- `middleware/` — authentication, authorization, validation, and error handling.
- `services/` — business logic that should not live inside controllers.
- `validators/` — request validation schemas.
- `utils/` — shared backend helpers.

Keep controllers focused on HTTP concerns and keep business rules testable.

### API direction

Use a consistent REST API structure under `/api`. Future endpoints should follow predictable resource naming, validation, authorization, pagination, and response conventions. Versioning can be introduced when external clients or compatibility requirements make it necessary.

## 9. Security and Reliability Requirements

Security is a core requirement, not a final polishing task.

- Protect all private API routes with authentication middleware.
- Enforce authorization and resource ownership on the server.
- Never trust role, user ID, or permission values supplied by the client.
- Validate and sanitize request data.
- Restrict which fields each role can create or update.
- Keep secrets and database credentials in environment variables.
- Never commit `.env` files, access tokens, or private credentials.
- Use strong production secrets and rotate any credential that may have been exposed.
- Configure CORS for the intended frontend origins rather than leaving an unrestricted policy in production.
- Add rate limits to authentication and other sensitive endpoints.
- Use safe, consistent error responses without leaking stack traces or secrets.
- Add upload validation before enabling attachments.
- Maintain audit records for sensitive administrative operations.
- Keep dependencies updated and review security advisories.

## 10. Quality Assurance and Testing

The project should introduce automated verification alongside feature development.

### Backend tests

- Registration and login validation.
- Password hashing and credential verification.
- JWT authentication and invalid/expired token handling.
- Role-based authorization.
- Ticket creation and ownership enforcement.
- Ticket update/delete permissions.
- Invalid IDs and missing resources.
- Pagination, filters, and error responses.

### Frontend tests

- Authentication forms and validation.
- Protected and guest-only routes.
- Ticket creation and editing flows.
- Dashboard filters and pagination.
- Loading, empty, and error states.
- Responsive navigation and key user journeys.

### Release checks

- Lint/build checks.
- API integration tests.
- Manual responsive UI review.
- Environment-variable verification.
- Deployment smoke tests.
- Regression checks for existing functionality.

## 11. Development Roadmap

The roadmap below is the proposed implementation sequence. Each phase should be completed and verified before moving on to dependent features.

| Phase | Focus | Key deliverables |
|---|---|---|
| 1 | Backend foundation and security | Protect ticket APIs, ownership model, authorization, validation, consistent errors. |
| 2 | Data model and ticket workflow | Ticket lifecycle, assignment, status history, comments, and permissions. |
| 3 | Customer experience | Customer-specific dashboard, My Tickets, ticket conversation, profile. |
| 4 | Agent workspace | Assigned queue, workload, ticket replies, internal notes, resolution workflow. |
| 5 | Admin workspace | User/role management, assignment controls, platform overview, audit trail. |
| 6 | Premium UI/UX | Unified design system, reusable components, responsive dashboards, polished states and interactions. |
| 7 | Notifications and reporting | In-app/email notifications, analytics, date filters, exportable reports. |
| 8 | Quality and production readiness | Automated tests, security hardening, logging, performance and deployment checks. |
| 9 | Advanced capabilities | Knowledge base, SLA automation, real-time updates, integrations, and optional AI assistance. |

### Immediate next implementation priorities

1. Apply authentication middleware to ticket routes.
2. Add a required creator reference to the Ticket model and define safe migration/backfill handling for any existing records.
3. Enforce customer ownership and administrator access in ticket controllers.
4. Restrict ticket updates to explicitly allowed fields and permissions.
5. Add the support-agent role only alongside a defined permission model.
6. Add backend tests for authentication, ownership, and authorization before expanding ticket functionality.

## 12. Definition of Done

A feature is not complete merely because its screen exists.

A feature can be marked complete when:

- The UI is responsive and consistent with the Qevora design system.
- The API validates input and returns predictable responses.
- Authentication and authorization are enforced on the server where required.
- Ownership and role permissions are tested.
- Loading, empty, success, and error states are handled.
- Relevant automated tests pass.
- Existing functionality has not regressed.
- The change is committed to the repository and its implementation status is updated in this document.

## 13. Project Principles

1. **Security first:** frontend restrictions never replace backend authorization.
2. **Build in verified increments:** implement, test, review, then proceed.
3. **Preserve working functionality:** avoid unnecessary rewrites.
4. **Consistent product experience:** use one design system across all pages.
5. **Maintainable architecture:** prefer clear modules over premature complexity.
6. **Honest progress tracking:** distinguish implemented, in-progress, and planned work.
7. **Production-minded decisions:** consider accessibility, performance, privacy, and reliability from the beginning.

---

## 14. Current Project Status Summary

**Current stage:** Early full-stack MVP with authentication, basic ticket operations, and initial dashboard/UI.

**Next milestone:** Secure the ticket API and introduce ticket ownership and role-aware access before building advanced agent and administrator workflows.

**Long-term direction:** A polished, secure, scalable helpdesk SaaS platform with dedicated customer, agent, and administrator experiences.

---

*This is a living blueprint. Update the implementation status and roadmap as features are built, tested, and merged into the main branch.*
