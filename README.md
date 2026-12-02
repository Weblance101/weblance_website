# Weblance — MERN Digital Agency Website

**Think Digital. Build Smart. Grow Beyond.**

Responsive digital-agency website built with React + Vite, Express and MongoDB. The interface uses a dark purple / black / electric-yellow visual system, a subtle static sparkle background, and a lightweight CSS 3D-style hero illustration that adapts to mobile screens.

## Project structure

```text
weblance/
├── client/
│   ├── public/
│   │   ├── images/              # Add approved project images here
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   ├── vite.config.js           # React plugin and Vite dev-server config
│   ├── vite.config.js           # React plugin and Vite dev-server config
│   └── src/
│       ├── components/          # Shared UI and hero visual
│       │   ├── index.jsx
│       │   └── HeroVisual.jsx
│       ├── data/                # Services and portfolio content
│       │   └── siteData.js
│       ├── pages/               # One file per route-level page
│       │   ├── shared/          # Reusable page hero and CTA sections
│       │   ├── Home.jsx
│       │   ├── About.jsx
│       │   ├── Services.jsx
│       │   ├── ServiceDetail.jsx
│       │   ├── Portfolio.jsx
│       │   ├── Contact.jsx
│       │   └── index.js         # Page exports for routing
│       ├── styles/              # Global design system and responsive styles
│       │   └── global.css
│       ├── App.jsx
│       └── main.jsx
├── server/
│   ├── vite.config.js           # React plugin and Vite dev-server config
│   ├── vite.config.js           # React plugin and Vite dev-server config
│   └── src/
│       ├── config/              # Database connection
│       ├── controllers/         # Inquiry request handling
│       ├── models/              # Mongoose schemas
│       ├── routes/              # API routes
│       ├── services/            # Email service
│       ├── app.js
│       └── server.js
├── package.json
└── README.md
```

## Requirements
- Node.js 20+ (Node.js 22 LTS recommended)
- npm
- MongoDB Atlas account (or local MongoDB)
- Business email SMTP credentials (optional)

## Install
Run from the project root:

```bash
npm install
```

## Configure backend
Copy `server/.env.example` to `server/.env` and fill in your own values:

```env
PORT=5000
MONGODB_URI=mongodb+srv://...
CLIENT_URL=http://localhost:5173
BUSINESS_EMAIL=hello@yourdomain.com
EMAIL_HOST=smtp.your-provider.com
EMAIL_PORT=587
EMAIL_USER=hello@yourdomain.com
EMAIL_PASS=your-app-password
WHATSAPP_NUMBER=91XXXXXXXXXX
```

Email variables are optional during development. Without SMTP, inquiries can still be saved to MongoDB when the database is configured. Never share SMTP passwords in chat or commit `.env` files.

## Configure frontend
Copy `client/.env.example` to `client/.env`:

```env
VITE_API_URL=http://localhost:5000
VITE_WHATSAPP_NUMBER=91XXXXXXXXXX
VITE_BUSINESS_EMAIL=hello@yourdomain.com
VITE_BUSINESS_PHONE=+91XXXXXXXXXX
```

Use the international WhatsApp number without `+`.

## Run locally

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend health: http://localhost:5000/api/health

## Included
- Home, About, Services, individual service details, Portfolio and Contact pages
- Responsive mobile navigation and layout
- Static, subtle mini-sparkle background
- CSS-based 3D-style homepage visual (no large external hero image required)
- Shared components and separated page/data/style folders
- Inquiry form with server-side validation
- MongoDB inquiry persistence and optional Nodemailer notifications
- WhatsApp, email and phone contact links
- Basic SEO metadata, robots.txt and sitemap
- Helmet security headers, CORS and rate limiting

## Before publishing
1. Replace all email, phone and WhatsApp placeholders.
2. Replace conceptual portfolio entries with approved screenshots and verified case-study details.
3. Configure MongoDB Atlas and SMTP (if email notifications are needed).
4. Replace `YOUR-DOMAIN.com` in sitemap/SEO references with the real domain.
5. Set production `CLIENT_URL` and `VITE_API_URL` values.
6. Test inquiry delivery, links, accessibility and mobile layouts on real devices.

This is a starter website implementation. Add real project content, final legal pages, and production monitoring before launch. No website can guarantee search rankings.
