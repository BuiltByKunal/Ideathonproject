# JanSetu - One Platform for Every Citizen's Grievance

Tagline: One Citizen. One Platform. Every Grievance. Transparent Action.

## Disclaimer
This project is a hackathon prototype (MVP) for demonstration and is not an official Government of India portal.

JanSetu is not an emergency service. For immediate danger, users must contact emergency authorities directly.

Crime/incident submissions in this prototype do not create an FIR automatically.

## Problem Statement
Citizens often do not know which department handles a grievance and lose visibility after filing. JanSetu provides one intake point, automatic classification, department routing, status tracking, SLA-based escalation, and accountability dashboards.

## Solution Overview
JanSetu allows citizens to:
- Register and log in.
- Submit grievances through a guided wizard.
- Add evidence references, location, and category.
- Receive AI-assisted classification (prototype deterministic engine).
- Get a realistic complaint ID and acknowledgement.
- Track progress via timeline and SLA countdown.
- Receive notifications and submit post-resolution feedback.

Authorities and admins can:
- View assigned complaints.
- Update statuses with notes.
- Escalate delayed grievances.
- Review analytics and department performance.
- Configure JanSetu Prototype SLA timelines.

## Features
- JWT authentication and role-based authorization (citizen, authority, admin)
- Registration with simulated OTP flow for demo
- Citizen dashboard with filters and search
- Complaint submission wizard with location and map picker (OpenStreetMap + Leaflet)
- AI classification endpoint (keyword-based deterministic model)
- Complaint ID generation (format like JS-2026-8A72K91)
- Timeline-based complaint tracking
- Auto escalation engine with configurable thresholds
- In-app notifications
- Feedback and reopen request flow
- Authority workflow pages
- Admin operations and analytics
- Public transparency dashboard with anonymized aggregates
- English/Hindi language selector foundation
- Mobile-first responsive UI with accessible form labels and keyboard-friendly interactions

## Tech Stack
Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide icons
- Recharts
- React Leaflet + OpenStreetMap tiles

Backend
- Node.js
- Express.js
- JWT auth
- bcrypt password hashing
- express-rate-limit + helmet + CORS

Database
- Prototype local JSON persistence in backend/data/db.json
- MongoDB schema definitions included under backend/src/models for production migration

## Architecture
- frontend: SPA, route-based UX, role-protected views
- backend: REST API, controllers/routes/middleware/services split
- prototype persistence layer with seed data
- deterministic AI classification service

Project structure:
- frontend/src/components
- frontend/src/pages
- frontend/src/layouts
- frontend/src/hooks
- frontend/src/services
- frontend/src/utils
- frontend/src/types
- backend/src/controllers
- backend/src/routes
- backend/src/models
- backend/src/middleware
- backend/src/services
- backend/src/utils
- backend/src/config

## Data Models
Mongo-ready schemas are provided for:
- User
- Complaint
- Department
- Notification
- Feedback

Prototype runtime stores the same model shape in local JSON.

## API Overview
Auth
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/forgot-password
- GET /api/auth/me

Complaints
- GET /api/complaints
- POST /api/complaints
- GET /api/complaints/:id
- PATCH /api/complaints/:id
- POST /api/complaints/:id/escalate
- POST /api/complaints/:id/feedback
- POST /api/complaints/classify

Departments
- GET /api/departments

Notifications
- GET /api/notifications
- PATCH /api/notifications/:id/read

Admin
- GET /api/admin/analytics
- GET /api/admin/complaints
- GET /api/admin/departments
- POST /api/admin/departments
- GET /api/admin/users
- GET /api/admin/settings
- PATCH /api/admin/settings/sla

Public
- GET /api/public/transparency
- GET /api/public/track/:complaintId

## Security Notes
Implemented for prototype:
- Password hashing with bcrypt
- JWT auth middleware
- Role checks for citizen/authority/admin
- Basic request rate limiting
- Helmet headers
- Input validations and user-safe error messages
- No raw server errors shown in UI

Production hardening still required:
- Government-grade identity verification
- Secure object storage for uploaded evidence
- Malware scanning and strict MIME checks
- Audit trails and tamper-proof logs
- SIEM, SOC monitoring, and legal compliance controls

## Demo Accounts
Citizen Demo
- identity: priya@demo.in
- password: Citizen@123

Authority Demo
- identity: municipal@jansetu.demo
- password: Authority@123

Admin Demo
- identity: admin@jansetu.demo
- password: Admin@123

## Setup
1. Copy environment variables
- cp .env.example .env

2. Install backend dependencies
- cd backend
- npm install

3. Install frontend dependencies
- cd ../frontend
- npm install

4. Run backend
- cd ../backend
- npm run dev

5. Run frontend
- cd ../frontend
- npm run dev

## Database Setup
Prototype mode runs with backend/data/db.json and auto-seeds if empty.

For MongoDB migration:
- Set MONGO_URI in .env
- Replace JSON store service with Mongoose persistence using provided schemas.

## End-to-End Demo Journey
1. Citizen opens JanSetu landing page.
2. Citizen registers (OTP simulated) or logs in.
3. Citizen submits grievance via wizard.
4. Citizen adds evidence references and location.
5. AI classification suggests category, department, and priority.
6. Complaint ID is generated and acknowledgement shown.
7. Complaint appears on citizen dashboard.
8. Authority logs in and sees assigned complaint.
9. Authority updates status and adds notes.
10. Citizen receives in-app notifications.
11. SLA countdown appears in tracking.
12. Delays trigger escalation under JanSetu Prototype SLA.
13. Authority resolves complaint.
14. Citizen submits feedback and can request reopen.
15. Public transparency dashboard reflects anonymized aggregates.

## Testing Checklist
- Registration works
- Login/logout works
- Complaint submission works
- Complaint ID generation works
- Citizen dashboard listing works
- Authority assigned view works
- Status updates and timeline updates work
- Notification center works
- Escalation actions work
- Feedback flow works
- Admin analytics and settings work
- Public transparency dashboard works

## Future Improvements
- Real SMS/email notification channels
- Real file upload storage with scanning
- Advanced NLP/LLM classification with confidence calibration
- Geospatial routing and jurisdiction boundaries
- Grievance deduplication and fraud/anomaly detection
- Multi-language expansion for additional Indian languages
- Accessibility audits against WCAG 2.2 AA
