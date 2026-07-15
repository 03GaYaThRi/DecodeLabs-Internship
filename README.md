# MotherMilk Connect

**Every Baby Deserves Nature's First Nutrition**

MotherMilk Connect is a healthcare coordination platform that helps families find certified human milk banks, book lactation consultants, register as donors, receive multilingual AI education, and track infant feeding and health.

## Product experience

- Premium responsive landing page with the complete family-to-care workflow
- Dedicated App Router pages for care discovery, partners, donors, AI guidance, resources, FAQs, and contact
- Email/password registration, email verification, password recovery, secure HttpOnly sessions, and sign-out
- Protected role-specific dashboards for mothers, donors, milk banks, hospitals, consultants, NGOs, and administrators
- Certified milk bank discovery with search, filters, live availability states, map fallback, and Google Maps Embed support
- Consultant discovery and appointment APIs for video, audio, chat, and in-person care
- Donor eligibility flow, health-document workflow, collection scheduling, status, certificates, and rewards model
- AI breastfeeding assistant with English, Telugu, Hindi, Tamil, Kannada, and Malayalam support
- Emergency phrase detection and immediate clinical escalation
- Feeding, growth, medicine, vaccination, and health-record timeline APIs
- Role workspaces for mothers, milk banks, consultants, hospitals, NGOs, and administrators
- Dark mode, responsive navigation, accessible forms, scroll motion, reduced-motion support, and healthcare-focused visual design

> This software is a production-oriented foundation, not a medical device. It must complete clinical, legal, privacy, security, and accessibility validation before handling real patient care.

## Technology

| Layer | Stack |
| --- | --- |
| Web | Next.js 15, React 19, TypeScript, Tailwind CSS, ShadCN-style Radix primitives, Framer Motion, Lucide, React Hook Form, Zod, Recharts |
| API | Node.js 20, Express 5, TypeScript, Zod, JWT, bcrypt, Helmet, CORS, rate limiting |
| Data | PostgreSQL, Prisma ORM |
| Integrations | Google Maps Embed, OpenAI or Gemini, Cloudinary signed uploads, Resend email, Twilio SMS |
| Hosting | Vercel (web), Render (API), Neon (PostgreSQL) |

## Repository structure

```text
.
├── apps
│   ├── web
│   │   ├── app
│   │   │   ├── dashboard
│   │   │   ├── (site)
│   │   │   ├── api/auth
│   │   │   ├── globals.css
│   │   │   └── layout.tsx
│   │   ├── components
│   │   └── public
│   └── api
│       ├── prisma
│       │   └── schema.prisma
│       └── src
│           ├── lib
│           ├── middleware
│           ├── routes
│           └── server.ts
├── .env.example
├── render.yaml
├── SECURITY.md
└── package.json
```

## Data model

The Prisma schema includes:

`Users`, `Mothers`, `Donors`, `Babies`, `MilkBanks`, `Hospitals`, `Consultants`, `Appointments`, `MilkInventory`, `Donations`, `Orders`, `Notifications`, `HealthRecords`, `FeedingLogs`, `Vaccinations`, and `AIChats`.

It also defines verified role states, clinical appointment modes, donation/fulfillment lifecycles, donor milk types, notification channels, indexes, and cascading ownership rules.

## Local development

### Requirements

- Node.js 20+
- npm 10+
- PostgreSQL 15+ or a Neon development branch

### Setup

```bash
git clone https://github.com/03GaYaThRi/DecodeLabs-Internship.git
cd DecodeLabs-Internship
npm install
cp .env.example .env
```

Set at minimum:

```dotenv
DATABASE_URL=postgresql://...
JWT_SECRET=use-at-least-32-random-characters
WEB_ORIGIN=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

Prepare the database and run both applications:

```bash
npm run db:generate
npm run db:migrate
npm run dev
```

- Web: `http://localhost:3000`
- API health: `http://localhost:4000/health`

### Quality commands

```bash
npm run lint
npm run typecheck
npm run build
```

## API overview

All responses use a `{ "data": ... }` envelope. Errors use `{ "error": { "code", "message", "details?" } }`.

| Method | Route | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register any supported user role |
| `POST` | `/api/auth/login` | Public | Receive a short-lived JWT |
| `GET` | `/api/auth/me` | Authenticated | Read the current user session |
| `POST` | `/api/auth/verify-email` | Public | Verify a time-limited email token |
| `POST` | `/api/auth/forgot-password` | Public | Request password reset instructions |
| `POST` | `/api/auth/reset-password` | Public | Set a password with a time-limited token |
| `GET` | `/api/milk-banks` | Public | Search verified milk banks and availability |
| `GET` | `/api/milk-banks/:id` | Public | Milk bank details and released inventory |
| `GET` | `/api/appointments/consultants` | Public | Search verified consultants |
| `POST` | `/api/appointments` | Mother | Book a consultation |
| `POST` | `/api/donations/eligibility` | Donor | Submit screening information |
| `POST` | `/api/donations/schedule` | Approved donor | Schedule collection |
| `GET` | `/api/donations/mine` | Donor | Track donation status |
| `POST` | `/api/tracking/feeding` | Mother | Create a feeding log |
| `POST` | `/api/tracking/health-record` | Clinical roles | Add a health record |
| `GET` | `/api/tracking/baby/:id/timeline` | Authenticated | Combined baby timeline |
| `POST` | `/api/ai/guidance` | Authenticated | Guardrailed multilingual AI guidance |
| `POST` | `/api/integrations/upload-signature` | Authenticated | Signed Cloudinary upload parameters |
| `POST` | `/api/integrations/notifications` | Authorized staff | Email, SMS, or in-app notification |

Protected routes expect:

```http
Authorization: Bearer <access-token>
```

## Provider configuration

### Google Maps

1. Enable **Maps Embed API** in Google Cloud.
2. Restrict the key to the deployed frontend domains.
3. Set `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`.

The discovery page uses an interactive Google map when configured and a built-in accessible visual fallback otherwise.

### OpenAI or Gemini

Set either `OPENAI_API_KEY` or `GEMINI_API_KEY`. OpenAI is preferred when both are present. AI responses are educational, logged with risk level, and immediately bypass the provider for known emergency phrases.

### Cloudinary

Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`. The API creates time-limited signatures; the secret never reaches the browser.

### Email and SMS

- Email: set `RESEND_API_KEY` and verify the sending domain.
- SMS: set `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, and `TWILIO_PHONE_NUMBER`.

For production, add explicit consent, quiet hours, delivery retries, idempotency keys, and opt-out handling.

## Deploy

### 1. Neon PostgreSQL

1. Create a Neon project and production branch.
2. Copy the pooled PostgreSQL connection string into `DATABASE_URL`.
3. Use a direct connection string for migration jobs if your Neon setup requires it.
4. From a trusted release environment run:

```bash
DATABASE_URL="..." npm run db:deploy -w @mothermilk/api
```

### 2. Render API

1. Connect this repository in Render.
2. Choose **Blueprint** and apply `render.yaml`.
3. Set `DATABASE_URL`, `WEB_ORIGIN`, and required provider secrets.
4. Confirm `/health` returns `status: "ok"`.

### 3. Vercel web

1. Import the repository in Vercel.
2. Set the root directory to `apps/web`.
3. Set:

```dotenv
NEXT_PUBLIC_API_URL=https://your-render-service.onrender.com/api
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=...
```

4. Deploy, then update Render's `WEB_ORIGIN` to the canonical Vercel domain.

## Authentication strategy

The API provides email/password JWT authentication with bcrypt hashes, email verification, hashed one-time reset tokens, and short-lived issuer/audience-bound access tokens. The Next.js web layer stores the access token in a Secure, SameSite, HttpOnly cookie, validates it in middleware, and protects every role dashboard.

Public partner registrations remain pending until an organization verifier approves them. Pending milk-bank, hospital, consultant, NGO, and administrator accounts can view their onboarding workspace, but privileged API actions remain locked.

For managed OTP/social authentication, connect Clerk webhooks to create/update the same `User` records, validate Clerk JWTs in `requireAuth`, and remove local password registration. Do not run two competing identity sources in production.

## Security and healthcare readiness

Implemented:

- bcrypt cost 12 password hashes
- 15-minute issuer/audience-bound JWTs
- role-based route guards
- Zod input validation
- Prisma parameterized data access
- Helmet headers, strict CORS, rate limits, request-size limits
- signed storage uploads
- minimal error disclosure
- AI red-flag escalation

Before real-world launch, complete the controls in [SECURITY.md](./SECURITY.md), use `HttpOnly` refresh-token rotation, add audit trails and consent versions, define health-data retention/deletion, validate regional healthcare/privacy obligations, and conduct independent security and clinical reviews.