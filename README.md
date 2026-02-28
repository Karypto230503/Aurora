<div align="center">

# Aurora

<img src="https://capsule-render.vercel.app/api?type=waving&color=timeGradient&height=250&section=header&text=Aurora&fontSize=80&animation=fadeIn&fontAlignY=35&desc=A%20Modern%20Learning%20Platform&descAlignY=55&descAlign=50" alt="Aurora Banner" />

**A modern, full-stack learning platform with role-based dashboards, a virtual credit economy, and automated certificate generation.**

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![Made with Love](https://img.shields.io/badge/Made_with-Love-red.svg?style=flat-square)](#)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](http://makeapullrequest.com)

<p align="center">
  <a href="#-about-the-project">🌟 About</a> •
  <a href="#-features--engineering-highlights">✨ Features</a> •
  <a href="#-tech-stack">📦 Tech Stack</a> •
  <a href="#-quick-start">🚀 Quick Start</a> •
  <a href="#-api-surface-overview">🔌 API</a> •
  <a href="#-contributing">🤝 Contributing</a>
</p>

</div>

---

## 🌟 About The Project

**Aurora** is more than just a typical Learning Management System (LMS) CRUD demo. It is designed as a **learning-oriented architecture simulation**, modeling real-world mechanics. 

It features robust multi-role authorization, an escrow-based credit lifecycle, and automated PDF certificate generation. Whether you're a Learner browsing the marketplace, an Instructor publishing premium content, or an Admin overseeing platform governance—Aurora provides a distinctly fluid user experience powered by modern web technologies, backed by a resilient service-layer architecture.

---

## ✨ Features & Engineering Highlights

### 👤 Role-Based Workflows
* **🎓 Learners:** Configure virtual wallets, browse the marketplace, purchase courses, complete MCQ validations, and receive automated PDF certificates.
* **🧑‍🏫 Instructors:** Publish courses, manage learning materials (video, audio, text, MCQs), and batch payout requests with a single click.
* **🛡️ Admins:** Act as the platform overseer. Manage the treasury, handle transaction governance, approve/reject payouts, and exercise material patch privileges.

### 💳 Financial Ledger System (Core Differentiator)
Models real fintech-style ledger behavior rather than simple balance mutation:
* Virtual banking accounts with credit limits and usage tracking.
* Atomic transfer operations and secret-based transactional validation.
* **Escrow Lifecycle:** Payout request → Escrow holding wallet → Admin Approval → Settlement workflow.

### 🏆 Course Lifecycle Model
Mirrors real digital marketplace lifecycle systems: 
* *Publish → Enroll → Escrow Hold → Payout Request → Admin Approval → Instructor Validation → Course Unlock → Completion → Certificate*

### 🎨 Fluid UI & Multi-Tier Architecture
* **Frontend:** Sleek, responsive animations driven by **Framer Motion**, styled with **Tailwind CSS 3**.
* **Backend:** Clear separation of routing, business rules, and data storage. Uses an atomic write-to-temp → rename JSON persistence strategy for zero external database dependencies during development.

---

## 📦 Tech Stack

<div align="center">
  <table>
    <tr>
      <td align="center" width="50%">
        <h3>Frontend 🎨</h3>
        <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" /> <br><br>
        <img src="https://img.shields.io/badge/React_Router_7-CA4245?style=for-the-badge&logo=react-router&logoColor=white" alt="React Router" /> <br><br>
        <img src="https://img.shields.io/badge/Tailwind_CSS_3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" /> <br><br>
        <img src="https://img.shields.io/badge/Framer_Motion_12-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" /> <br><br>
        <img src="https://img.shields.io/badge/Vite_7-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
      </td>
      <td align="center" width="50%">
        <h3>Backend ⚙️</h3>
        <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" /> <br><br>
        <img src="https://img.shields.io/badge/Express_5-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" /> <br><br>
        <img src="https://img.shields.io/badge/PDFKit-FF0000?style=for-the-badge&logo=adobe-acrobat-reader&logoColor=white" alt="PDFKit" /> <br><br>
        <img src="https://img.shields.io/badge/UUID_v4-4053D6?style=for-the-badge&logo=files&logoColor=white" alt="UUID" /> <br><br>
        <img src="https://img.shields.io/badge/JSON_Persistence-F7DF1E?style=for-the-badge&logo=json&logoColor=black" alt="JSON Data" />
      </td>
    </tr>
  </table>
</div>

---

## 🚀 Quick Start

### Prerequisites
* [Node.js](https://nodejs.org/) (v18 or higher)
* [npm](https://www.npmjs.com/) (v9 or higher)

### 1️⃣ Clone the Repository
```bash
git clone [https://github.com/Karypto230503/Aurora.git](https://github.com/Karypto230503/Aurora.git)
cd Aurora

```

### 2️⃣ Start the Backend Server

```bash
cd server
npm install
node src/index.js

```

> 💡 *The Express API will boot up securely at `http://localhost:4000*`

### 3️⃣ Start the Frontend App

*(In a new terminal window)*

```bash
cd client
npm install
npm run dev

```

> 💡 *The React SPA will be available at `http://localhost:5173*`

---

## 🔌 API Surface Overview

**Authentication**

* `POST /api/auth/login`
* `POST /api/auth/register`

**Marketplace**

* `GET /api/courses`
* `GET /api/courses/:id`

**Learner Operations**

* `GET /api/learners/:id`
* `POST /api/learners/:id/enroll`
* `POST /api/learners/:id/complete`

**Instructor Operations**

* `GET /api/instructors/:id/dashboard`
* `POST /api/instructors/:id/payout`

**Admin & Bank Operations**

* `GET /api/admin/dashboard`
* `POST /api/admin/transactions/:id`
* `GET /api/bank/:accountId`

---

## 📁 Project Structure

```text
📦 Aurora
 ┣ 📂 client/                # React 19 Frontend application
 ┃  ┣ 📂 src/
 ┃  ┃  ┣ 📂 api/             # Axios API client methods
 ┃  ┃  ┣ 📂 components/      # Reusable UI elements & animations
 ┃  ┃  ┣ 📂 pages/           # Dedicated Dashboards (Learner, Instructor, Admin)
 ┃  ┃  ┗ 📂 context/         # Auth contexts
 ┃  ┗ 📜 vite.config.js
 ┃
 ┗ 📂 server/                # Node.js + Express backend
    ┣ 📂 src/
    ┃  ┣ 📂 routes/          # RESTful API route definitions
    ┃  ┣ 📂 services/        # Business logic & operations
    ┃  ┗ 📂 data/            # In-memory store & Atomic JSON persistence
    ┗  📜 package.json

```

---

## 🔮 Future Enhancements (Production Upgrade Path)

* Refine the UI for production-base
* Replace in-memory store with PostgreSQL
* Add JWT authentication
* Add Docker containerization
* Add CI/CD workflow
* Add Stripe integration for real payments
* Convert to microservice-based architecture
* Implement caching layer (Redis)

---

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---
