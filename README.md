# Career City — Full Stack Web Application

A full-stack employment agency and recruitment platform for **Career City**, completely re-architected with **React**, **Vite**, and **Express.js**, faithfully replicating and upgrading the original website at [careercity.godaddysites.com](https://careercity.godaddysites.com/).

---

## 🌟 Brand Identity & Original Content Preserved

| Element | Original Detail |
|---|---|
| **Company Name** | **Career City** |
| **Tagline** | *Building The Better Career* |
| **Official Announcement** | *Career City : A World of Talent — Reach Us For Best Career Options* |
| **Hero Headline** | *Find Your Dream Job Today* |
| **Head Office Address** | Plot no 649, Dhandra Enclave, Dhandra Road, District Ludhiana - 141013, Punjab, India |
| **Direct Phone Lines** | `+91 6280420062` / `+91 7986833038` |
| **Emails** | `careercity02@outlook.com` / `careercity00@outlook.com` |
| **Hours of Operation** | Available 24x7 for any query |
| **Primary Theme Colors** | Electric Violet (`#4300FF`), Deep Navy (`#09265E`), Sky Accent (`#38bdf8`) |

---

## 🚀 Key Features

1. **Brand SVG Logo & Typography**
   - Signature 3-figure waveform emblem inspired by the original logo.
   - Luxury Google Fonts: *Plus Jakarta Sans* & *Outfit*.
2. **Interactive Hero & Live Job Search**
   - Real-time search filter by title, keyword, department, and location.
   - Prominent Purple Callout Banner ("Welcome to Career City: Building The Better Career").
   - Stats row: 5+ Years Experience, 1,200+ Placed Candidates, 350+ Corporate Partners, 98.5% Satisfaction.
3. **Professionals In Action Interactive Carousel**
   - 9-slide interactive gallery with autoplay, pause toggle, and thumbnail navigation.
4. **About Career City & Core Mission**
   - "Who We Are": 5+ years of recruitment excellence.
   - "Our Mission": Matching the right talent with the right companies.
5. **Why Choose Career City (6 Value Proposition Cards)**
   - 01. Customized Solutions
   - 02. Quality Candidates Approach
   - 03. Cost Effective
   - 04. Long Term Partnerships with Best Clients
   - 05. Providing Best Career Opportunities
   - 06. We Find Your Dream JOB
6. **Agency Overview & 3 Employment Pillars**
   - 1. Browse Job Listings
   - 2. Get Personalized Job Recommendations
   - 3. Connect with Employers
7. **Tailored Recruitment Services**
   - Temporary & Contract Staffing
   - Career Coaching & Resume Review
   - Employer Talent Sourcing & Executive Headhunting
8. **Live Job Board with Real-Time Filters**
   - Filter by categories: IT & Software, Sales & BD, HR & Admin, Accounts, Operations, Temporary.
   - Requirements accordion & "Quick Apply" with preselected job role.
9. **Candidate Resume / Application Submission Modal**
   - Form fields matching original GoDaddy site (`We're Hiring!`).
   - Supports resume file upload (PDF/DOCX) via Multer or portfolio link.
   - Confetti celebration upon successful application.
10. **Online Consultation Booking Modal**
    - Active 1-on-1 career consultation scheduler.
11. **Contact Us Section & Location**
    - Click-to-call phone numbers (`+91 6280420062` / `+91 7986833038`).
    - Click-to-email links.
    - Embedded Google Map for Dhandra Road, Ludhiana.
    - Direct WhatsApp floating button.
    - Contact inquiry form connected to Express API.
12. **Signature Footer**
    - Includes the original message: *"Thanks For Visiting Our Website"*.

---

## 🛠️ Project Structure

```text
carrier city/
├── backend/
│   ├── data/
│   │   ├── applications.json  # Candidate job applications & resumes
│   │   ├── appointments.json  # Online consultation bookings
│   │   ├── contacts.json      # Customer inquiry messages
│   │   └── jobs.json          # Live job openings dataset
│   ├── uploads/               # Uploaded resume documents (.pdf, .docx)
│   ├── package.json
│   └── server.js              # Express REST API (Port 5000)
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AboutSection.jsx & .css
│   │   │   ├── AgencyOverview.jsx & .css
│   │   │   ├── AppointmentModal.jsx & .css
│   │   │   ├── ApplyModal.jsx & .css
│   │   │   ├── CarouselSection.jsx & .css
│   │   │   ├── ContactSection.jsx & .css
│   │   │   ├── EntryModal.jsx & .css
│   │   │   ├── FloatingActions.jsx & .css
│   │   │   ├── Footer.jsx & .css
│   │   │   ├── Hero.jsx & .css
│   │   │   ├── JobBoard.jsx & .css
│   │   │   ├── Logo.jsx
│   │   │   ├── Navbar.jsx & .css
│   │   │   ├── ServicesSection.jsx & .css
│   │   │   └── WhyChooseSection.jsx & .css
│   │   ├── App.jsx & .css
│   │   ├── index.css          # Design System tokens, utilities, responsive layout
│   │   └── main.jsx
│   ├── index.html             # SEO meta tags, Google Fonts, and favicon
│   ├── package.json
│   └── vite.config.js         # Configured with proxy to port 5000
└── README.md
```

---

## 🏃‍♂️ How to Run Locally

### 1. Start the Express Backend:
```bash
cd backend
npm start
# Server runs on: http://localhost:5000
# REST Endpoints:
# - GET  /api/health
# - GET  /api/info
# - GET  /api/stats
# - GET  /api/jobs
# - POST /api/contact
# - POST /api/apply
# - POST /api/appointments
```

### 2. Start the React + Vite Frontend:
```bash
cd frontend
npm run dev
# Vite runs on: http://localhost:5173
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser.
