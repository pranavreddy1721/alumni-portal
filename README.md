<div align="center">

<!-- Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=1e40af&height=200&section=header&text=Alumni%20Portal&fontSize=56&fontColor=ffffff&fontAlignY=38&desc=Connect%20%E2%80%A2%20Learn%20%E2%80%A2%20Grow&descAlignY=58&descSize=20&animation=fadeIn" width="100%" />

<br/>

<!-- Badges -->
<p>
  <img src="https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Express-4.18-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Socket.io-4.6-010101?style=for-the-badge&logo=socket.io&logoColor=white" />
</p>
<p>
  <img src="https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" />
  <img src="https://img.shields.io/badge/Cloudinary-Media-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white" />
  <img src="https://img.shields.io/badge/Brevo-OTP%20Email-22B573?style=for-the-badge&logo=maildotru&logoColor=white" />
  <img src="https://img.shields.io/badge/bcrypt-Password%20Hash-FF6B6B?style=for-the-badge&logo=letsencrypt&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" />
</p>

<br/>

> **A full-stack web platform that bridges the gap between Students, Alumni, and Teachers —**  
> enabling mentorship, job referrals, real-time chat, and event coordination under one roof.

<br/>

[🚀 Live Demo](#) &nbsp;•&nbsp; [📖 API Docs](#api-endpoints) &nbsp;•&nbsp; [🐛 Report Bug](https://github.com/pranavreddy1721/alumni-portal/issues) &nbsp;•&nbsp; [💡 Request Feature](https://github.com/pranavreddy1721/alumni-portal/issues)

</div>

---

## 📋 Table of Contents

- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [🗂️ Project Structure](#️-project-structure)
- [🗄️ Database Schema](#️-database-schema)
- [🔌 API Endpoints](#-api-endpoints)
- [🔐 Role-Based Access Control](#-role-based-access-control)
- [⚙️ Environment Variables](#️-environment-variables)
- [🚀 Getting Started](#-getting-started)
- [📱 Mobile Responsive](#-mobile-responsive)
- [🔒 Security Features](#-security-features)
- [🤝 Contributing](#-contributing)

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 👥 User Roles
- 🎓 **Student** — browse alumni, apply for jobs, register for events, chat
- 🏆 **Alumni** — post job referrals, mentor students, attend events, chat
- 👨‍🏫 **Teacher** — view students & alumni, manage events, communicate
- 🛡️ **Admin** — approve alumni accounts, manage users & content
- 👑 **Super Admin** — full system oversight and admin management

</td>
<td width="50%">

### 🔐 Authentication
- Email + Password registration
- OTP-based **email verification** (6-digit, expires in 10 min)
- JWT tokens with 7-day expiry
- Forgot password via OTP
- Brute-force protection (5 attempts → 2hr lockout)
- Rate limiting on all auth endpoints

</td>
</tr>
<tr>
<td width="50%">

### 💼 Jobs & Referrals
- Alumni post job openings
- Students apply with resume + cover letter
- Application status tracking (pending → shortlisted → accepted)
- Filter by type: Full-time, Part-time, Internship, Remote, Contract
- Deadline management

</td>
<td width="50%">

### 📅 Events
- Create workshops, seminars, alumni-meets, webinars, hackathons
- Online (with Meet link) or offline (with venue)
- Event banner upload via Cloudinary
- One-click registration with attendee cap
- Category and date filtering

</td>
</tr>
<tr>
<td width="50%">

### 💬 Real-Time Chat
- One-on-one private messaging via **Socket.io**
- Typing indicators
- Read receipts
- Message history persisted in MongoDB
- Role-aware contact list

</td>
<td width="50%">

### 👤 Rich Profiles
- Avatar upload (Cloudinary, face-cropped)
- Resume PDF upload (Cloudinary)
- LinkedIn, GitHub, portfolio links
- Role-specific fields (company, dept, year, skills…)
- Mentorship availability toggle for alumni

</td>
</tr>
</table>

---

## 🛠️ Tech Stack

### 🖥️ Frontend

| Technology | Version | Purpose |
|---|---|---|
| <img src="https://skillicons.dev/icons?i=react" width="20"/> **React** | 18.2.0 | UI library — component-based SPA |
| <img src="https://skillicons.dev/icons?i=js" width="20"/> **React Router DOM** | 6.20.0 | Client-side routing & protected routes |
| **Axios** | 1.6.2 | HTTP client — all API calls with interceptors |
| **Socket.io Client** | 4.6.1 | Real-time WebSocket connection for chat |
| **React Hot Toast** | 2.4.1 | Non-blocking toast notifications |
| **Lucide React** | 0.294.0 | Clean icon set (SVG-based) |
| **CSS (custom)** | — | Mobile-first responsive design, no UI framework |

### ⚙️ Backend

| Technology | Version | Purpose |
|---|---|---|
| <img src="https://skillicons.dev/icons?i=nodejs" width="20"/> **Node.js** | 18+ | JavaScript runtime |
| <img src="https://skillicons.dev/icons?i=express" width="20"/> **Express.js** | 4.18.2 | REST API framework, routing, middleware |
| **Socket.io** | 4.6.1 | WebSocket server for real-time chat |
| **bcryptjs** | 2.4.3 | Password hashing (12 salt rounds) |
| **jsonwebtoken** | 9.0.2 | JWT generation & verification (7-day expiry) |
| **Brevo API** | — | Transactional email over HTTPS — OTP + welcome emails |
| **Helmet** | 7.0.0 | HTTP security headers |
| **express-rate-limit** | 7.1.0 | Rate limiting — 20 auth req/15min, 5 OTP req/min |
| **express-mongo-sanitize** | 2.2.0 | Prevents NoSQL injection attacks |
| **xss-clean** | 0.1.4 | Strips XSS from request body/params |
| **hpp** | 0.2.3 | HTTP Parameter Pollution protection |
| **Nodemon** | 3.0.1 | Auto-restart on file change (dev only) |

### 🗄️ Database

| Technology | Version | Purpose |
|---|---|---|
| <img src="https://skillicons.dev/icons?i=mongodb" width="20"/> **MongoDB Atlas** | Cloud | Primary NoSQL database (hosted) |
| **Mongoose** | 8.0.0 | ODM — schemas, validation, relationships, TTL indexes |

### ☁️ Cloud Services

| Service | Purpose |
|---|---|
| <img src="https://res.cloudinary.com/cloudinary/image/upload/c_scale,w_20/v1/logo/cloudinary_icon_blue.png" width="20"/> **Cloudinary** | Avatar images (500×500 face-crop), Resume PDFs, Event banners |
| **MongoDB Atlas** | Managed cloud database with automatic backups |
| **Brevo** | Transactional emails (OTP, welcome, approvals) |

---

## 🗂️ Project Structure

```
alumni-portal/
├── client/                          # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx           # Top navigation bar (responsive)
│   │   │   ├── Sidebar.jsx          # Collapsible role-aware sidebar
│   │   │   ├── ProfileCard.jsx      # Reusable user card component
│   │   │   └── ProtectedRoute.jsx   # Auth + role guard for routes
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # Global auth state (user, login, logout)
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   │   ├── Login.jsx        # Login form
│   │   │   │   ├── Register.jsx     # Registration + role selection
│   │   │   │   ├── VerifyOTP.jsx    # 6-box OTP input + resend
│   │   │   │   └── ForgotPassword.jsx
│   │   │   ├── dashboards/
│   │   │   │   ├── StudentDashboard.jsx
│   │   │   │   ├── AlumniDashboard.jsx
│   │   │   │   ├── TeacherDashboard.jsx
│   │   │   │   ├── AdminDashboard.jsx
│   │   │   │   └── SuperAdminDashboard.jsx
│   │   │   ├── profile/
│   │   │   │   ├── MyProfile.jsx    # Edit own profile (role-specific fields)
│   │   │   │   └── ViewProfile.jsx  # View any user's public profile
│   │   │   ├── Alumni/
│   │   │   │   ├── AlumniSearch.jsx # Search + filter alumni directory
│   │   │   │   └── AlumniProfile.jsx
│   │   │   ├── Students/
│   │   │   │   └── StudentSearch.jsx
│   │   │   ├── Teachers/
│   │   │   │   └── TeacherSearch.jsx
│   │   │   ├── Jobs/
│   │   │   │   └── JobList.jsx      # Job board with apply functionality
│   │   │   ├── Events/
│   │   │   │   └── EventList.jsx    # Event listing + registration
│   │   │   └── Chat/
│   │   │       └── ChatPage.jsx     # Real-time chat UI
│   │   ├── services/
│   │   │   ├── api.js               # Axios instance + request/response interceptors
│   │   │   └── authService.js       # Auth API calls (register, login, OTP…)
│   │   ├── index.css                # Global styles + responsive breakpoints
│   │   └── App.jsx                  # Route definitions + layout wrapper
│   └── package.json
│
└── server/                          # Node.js / Express Backend
    ├── config/
    │   ├── db.js                    # MongoDB Atlas connection
    │   └── cloudinary.js            # Cloudinary + Multer storage config
    ├── controllers/
    │   ├── authController.js        # Register, login, OTP, JWT, password reset
    │   ├── profileController.js     # CRUD profiles, avatar/resume upload, search
    │   ├── jobController.js         # Job CRUD, applications, status tracking
    │   ├── eventController.js       # Event CRUD, registrations
    │   ├── messageController.js     # Chat history fetch & store
    │   ├── userController.js        # User management (admin)
    │   └── adminController.js       # Approvals, stats, admin actions
    ├── middleware/
    │   ├── authMiddleware.js        # JWT verify → attach req.user
    │   └── roleMiddleware.js        # authorize(...roles) guard
    ├── models/
    │   ├── User.js                  # Auth user (name, email, role, password hash)
    │   ├── Profile.js               # Extended profile data (role-specific fields)
    │   ├── OTP.js                   # Hashed OTP with TTL auto-delete
    │   ├── Job.js                   # Job posts + applicants sub-document
    │   ├── Event.js                 # Events + registrations
    │   └── Message.js               # Chat messages (sender, receiver, read)
    ├── routes/
    │   ├── authRoutes.js            # /api/auth/*
    │   ├── profileRoutes.js         # /api/profiles/*
    │   ├── jobRoutes.js             # /api/jobs/*
    │   ├── eventRoutes.js           # /api/events/*
    │   ├── messageRoutes.js         # /api/messages/*
    │   ├── userRoutes.js            # /api/users/*
    │   └── adminRoutes.js           # /api/admin/*
    ├── utils/
    │   ├── sendEmail.js             # Brevo email sender
    │   ├── generateOTP.js           # Cryptographically random 6-digit OTP
    │   └── emailTemplates.js        # HTML email templates (OTP, welcome, approval)
    ├── server.js                    # Express app + Socket.io + DB connect
    └── package.json
```

---

## 🗄️ Database Schema

### 👤 User
```
User {
  name           String   — Display name
  email          String   — Unique, lowercase
  password       String   — bcrypt hashed (12 rounds), never returned in queries
  role           Enum     — student | alumni | teacher | admin | superadmin
  isEmailVerified Boolean — Must be true before login is allowed
  isApproved     Boolean  — Alumni require admin approval (auto-true for others)
  isActive       Boolean  — Soft delete / deactivation
  loginAttempts  Number   — Brute-force counter
  lockUntil      Date     — 2-hour lockout after 5 failed attempts
  lastLogin      Date
  avatar         String   — Cloudinary URL
}
```

### 🧾 Profile (linked 1-to-1 with User)
```
Profile {
  userId         ObjectId → User

  — Common —
  bio            String   (max 600 chars)
  avatar         String   — Cloudinary URL
  location, phone String
  linkedin, github, website, resume String

  — Student —
  fullName, department, year (1st–4th), section String
  interests, skills        [String]

  — Alumni —
  passOutYear, currentCompany, roleInCompany String
  experience               Number
  isAvailableForMentorship Boolean
  achievements             [String]

  — Teacher —
  teacherDepartment, qualification String
  yearsOfExperience        Number
  subjectsTaught           [String]
}
```

### 📄 OTP
```
OTP {
  email     String   — lowercased
  otp       String   — bcrypt hashed
  type      Enum     — EMAIL_VERIFY | FORGOT_PASSWORD
  attempts  Number   — incremented on wrong guesses (max 5)
  isUsed    Boolean
  expiresAt Date     — TTL index auto-deletes after expiry (10 min)
}
```

### 💼 Job
```
Job {
  title, company, description String
  requirements, skills  [String]
  location, salary      String
  type    Enum   — full-time | part-time | internship | contract | remote
  postedBy  ObjectId → User (alumni/admin)
  applicants [{
    userId, resume, coverLetter  String
    appliedAt  Date
    status  Enum — pending | reviewed | shortlisted | accepted | rejected
  }]
  deadline  Date
  isActive  Boolean
}
```

### 📅 Event
```
Event {
  title, description String
  date  Date,  time String
  venue String,  isOnline Boolean,  meetLink String
  banner    String   — Cloudinary URL
  postedBy  ObjectId → User
  registrations [ObjectId → User]
  maxAttendees  Number
  category  Enum — workshop | seminar | alumni-meet | webinar | hackathon | other
}
```

### 💬 Message
```
Message {
  senderId    ObjectId → User
  receiverId  ObjectId → User
  message     String (max 1000)
  isRead      Boolean
  messageType Enum — text | file
}
— Compound index on (senderId, receiverId, createdAt) for fast chat history
```

---

## 🔌 API Endpoints

### 🔐 Auth — `/api/auth`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/register` | ❌ | Register new user (triggers OTP email) |
| `POST` | `/verify-email` | ❌ | Verify OTP → returns JWT token |
| `POST` | `/resend-otp` | ❌ | Resend verification OTP (1-min cooldown) |
| `POST` | `/login` | ❌ | Login → returns JWT token |
| `POST` | `/forgot-password` | ❌ | Send password-reset OTP |
| `POST` | `/verify-reset-otp` | ❌ | Verify reset OTP |
| `POST` | `/reset-password` | ❌ | Set new password |
| `GET` | `/me` | ✅ | Get current logged-in user |

### 👤 Profiles — `/api/profiles`

| Method | Endpoint | Auth | Roles | Description |
|---|---|---|---|---|
| `GET` | `/me` | ✅ | All | Get own profile |
| `PUT` | `/me` | ✅ | All | Update own profile |
| `POST` | `/upload-avatar` | ✅ | All | Upload profile photo → Cloudinary |
| `POST` | `/upload-resume` | ✅ | All | Upload resume PDF → Cloudinary |
| `GET` | `/alumni/search` | ✅ | All | Search alumni directory |
| `GET` | `/teachers/search` | ✅ | Student, Alumni, Admin | Search teachers |
| `GET` | `/students/search` | ✅ | Teacher, Alumni, Admin | Search students |
| `GET` | `/:userId` | ✅ | All | View any user's profile |

### 💼 Jobs — `/api/jobs`

| Method | Endpoint | Auth | Roles | Description |
|---|---|---|---|---|
| `GET` | `/` | ✅ | All | List all active jobs |
| `GET` | `/my-applications` | ✅ | Student | Student's job applications |
| `GET` | `/:id` | ✅ | All | Job details |
| `POST` | `/` | ✅ | Alumni, Admin | Post a new job |
| `PUT` | `/:id` | ✅ | Alumni, Admin | Edit job |
| `DELETE` | `/:id` | ✅ | Alumni, Admin | Delete job |
| `POST` | `/:id/apply` | ✅ | Student | Apply for job |

### 📅 Events — `/api/events`

| Method | Endpoint | Auth | Roles | Description |
|---|---|---|---|---|
| `GET` | `/` | ✅ | All | List all events |
| `GET` | `/:id` | ✅ | All | Event details |
| `POST` | `/` | ✅ | Admin, Teacher, Alumni | Create event (with banner upload) |
| `DELETE` | `/:id` | ✅ | Admin, SuperAdmin | Delete event |
| `POST` | `/:id/register` | ✅ | All | Register for event |

### 💬 Messages — `/api/messages`
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/contacts` | ✅ | Get contacts / recent conversations |
| `GET` | `/:userId` | ✅ | Fetch chat history with a user |
| `POST` | `/` | ✅ | Save a message (live delivery is relayed by the client over Socket.io) |
| `DELETE` | `/:id` | ✅ | Delete a message |

Socket connections must send the login token (`auth: { token }`); chat rooms are limited to the two users in them.

---

## 🔐 Role-Based Access Control

```
┌──────────────┬──────────┬──────────┬──────────┬──────────┬────────────┐
│  Feature     │ Student  │  Alumni  │ Teacher  │  Admin   │ SuperAdmin │
├──────────────┼──────────┼──────────┼──────────┼──────────┼────────────┤
│ View Alumni  │    ✅    │    ✅    │    ✅    │    ✅    │     ✅     │
│ View Students│    ❌    │    ✅    │    ✅    │    ✅    │     ✅     │
│ View Teachers│    ✅    │    ✅    │    ✅    │    ✅    │     ✅     │
│ Post Jobs    │    ❌    │    ✅    │    ❌    │    ✅    │     ✅     │
│ Apply Jobs   │    ✅    │    ❌    │    ❌    │    ❌    │     ❌     │
│ Post Events  │    ❌    │    ✅    │    ✅    │    ✅    │     ✅     │
│ Approve Alumni│   ❌   │    ❌    │    ❌    │    ✅    │     ✅     │
│ Manage Admins│    ❌    │    ❌    │    ❌    │    ❌    │     ✅     │
│ Real-time Chat│   ✅   │    ✅    │    ✅    │    ✅    │     ✅     │
└──────────────┴──────────┴──────────┴──────────┴──────────┴────────────┘
```

---

## ⚙️ Environment Variables

Create a `.env` file inside `alumni-portal/server/`:

```env
# ── Server ───────────────────────────────────────────────────
NODE_ENV=development
PORT=5000

# ── MongoDB Atlas ─────────────────────────────────────────────
# Get from: https://cloud.mongodb.com → Connect → Drivers
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/alumni-portal?retryWrites=true&w=majority

# ── JWT ───────────────────────────────────────────────────────
# Generate a strong secret: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
JWT_SECRET=your_super_secret_jwt_key_minimum_32_chars
JWT_EXPIRE=7d

# ── Brevo (for OTP emails) ────────────────────────────────────
# Create an API key at https://app.brevo.com and verify your sender address
BREVO_API_KEY=your_brevo_api_key
EMAIL_FROM_ADDRESS=you@yourdomain.com
EMAIL_FROM_NAME=Alumni Portal

# ── Cloudinary ────────────────────────────────────────────────
# Get from: https://cloudinary.com → Dashboard
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# ── CORS ──────────────────────────────────────────────────────
CLIENT_URL=http://localhost:3000
```

Create a `.env` file inside `alumni-portal/client/` (optional):

```env
REACT_APP_API_URL=http://localhost:5000/api
```

> ⚠️ **Never commit `.env` files to Git.** They are already in `.gitignore`.

---

## 🚀 Getting Started

### Prerequisites

```bash
node -v   # v18 or higher
npm -v    # v9 or higher
```

### 1. Clone the repository

```bash
git clone https://github.com/pranavreddy1721/alumni-portal.git
cd alumni-portal/alumni-portal
```

### 2. Install dependencies

```bash
# Backend
cd server
npm install

# Frontend (new terminal)
cd ../client
npm install
```

### 3. Configure environment variables

```bash
cd server
cp .env.example .env     # then fill in all values (see above)
```

### 4. Start the development servers

```bash
# Terminal 1 — Backend (http://localhost:5000)
cd server
npm run dev

# Terminal 2 — Frontend (http://localhost:3000)
cd client
npm start
```

### 5. Create your first Super Admin

After starting the server, run this once in a MongoDB shell or Compass:

```js
// In MongoDB Atlas → Browse Collections → users
// Or via mongosh:
db.users.updateOne(
  { email: "youremail@example.com" },
  { $set: { role: "superadmin", isEmailVerified: true, isApproved: true } }
)
```

---

## 📱 Mobile Responsive

The platform is fully responsive with a mobile-first CSS approach:

| Breakpoint | Layout |
|---|---|
| `> 1024px` | Sidebar always visible, full desktop layout |
| `768px – 1024px` | Sidebar becomes off-canvas drawer |
| `< 768px` | 2-column stat grids, stacked form rows, simplified pagination |
| `< 480px` | Single column layout, optimized touch targets |

Key responsive components:
- **Sidebar** — fixed off-canvas on mobile with dark overlay tap-to-close
- **Stats grid** — 4-col → 2-col → 2-col on small screens
- **Profile/search cards** — auto-fill grid collapses gracefully
- **Filter bars** — stack vertically on small screens
- **Auth forms** — full-width, touch-optimized inputs

---

## 🔒 Security Features

| Feature | Implementation |
|---|---|
| **Password hashing** | bcrypt with 12 salt rounds |
| **JWT tokens** | 7-day expiry, verified on every protected route |
| **OTP security** | Hashed with bcrypt, 10-min TTL, max 5 attempts |
| **Brute-force protection** | Account locked 2 hours after 5 failed logins |
| **Rate limiting** | 20 auth req/15min, 5 OTP req/min, 100 general req/15min |
| **NoSQL injection** | `express-mongo-sanitize` strips `$` and `.` from inputs |
| **XSS protection** | `xss-clean` sanitizes all request body/params/query |
| **HTTP headers** | `helmet` sets 11 security headers |
| **HPP** | `hpp` prevents HTTP parameter pollution |
| **CORS** | Restricted to `CLIENT_URL` only |

---

## 🤝 Contributing

Contributions are welcome!

```bash
# 1. Fork the repo
# 2. Create your feature branch
git checkout -b feature/AmazingFeature

# 3. Commit your changes
git commit -m 'Add some AmazingFeature'

# 4. Push to the branch
git push origin feature/AmazingFeature

# 5. Open a Pull Request
```

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">

**Built with ❤️ by [Pranav Reddy](https://github.com/pranavreddy1721)**

<img src="https://capsule-render.vercel.app/api?type=waving&color=1e40af&height=100&section=footer" width="100%" />

</div>
