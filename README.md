# ⚡ TaskFlow: Enterprise Task Management Platform

**Architected and Developed by:** Ahmed Maamoun

---

## 📖 Overview

TaskFlow is a premium, full-stack Task Management application built to handle complex enterprise productivity needs. It combines a highly responsive frontend with a strictly typed, scalable backend architecture. Whether managing individual milestones or orchestrating team collaborations, TaskFlow provides a zero-latency, intuitive experience.

---

## 📸 Platform Previews

<div align="center">
  <img src="github_assets/landing.png" alt="Landing Page" width="800" />
</div>
<br/>
<div align="center">
  <img src="github_assets/dashboard.png" alt="Dashboard" width="400" />
  <img src="github_assets/dashboard_tasks.png" alt="Tasks View" width="400" />
</div>

---

## ✨ Core Engineering Features

- **Micro-interactions & UX:** A clean, modern dashboard built with Tailwind CSS, featuring smooth drag-and-drop mechanics.
- **Real-Time Data Sync:** Optimistic UI updates coupled with robust backend validation ensure seamless state management.
- **Advanced Scheduling Engine:** Integrated calendar view with custom timezone-aware reminders.
- **Secure Authentication:** JWT-based stateless authentication with strict route protection.

---

## 🧠 Technical Challenges I Overcame

1. **State Management & Optimistic Updates:**
   - *Challenge:* Waiting for the server to confirm a task status change (e.g., Drag & Drop to 'Done') causes UI lag.
   - *Solution:* I implemented an optimistic UI update strategy on the frontend. The UI updates instantly while the API request processes in the background. If the request fails, the state gracefully rolls back, ensuring perceived zero-latency for the user.
2. **Complex Relational Queries:**
   - *Challenge:* Fetching tasks with their nested relations (assigned users, tags, sub-tasks) while maintaining low API latency.
   - *Solution:* I utilized Prisma ORM to construct highly optimized SQL queries with precise `select` and `include` clauses, avoiding the N+1 query problem and keeping database execution times under 20ms.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Architecture** | Next.js, React, Tailwind CSS |
| **Backend API** | Node.js, Express, TypeScript |
| **Database & ORM** | PostgreSQL, Prisma |
| **Infrastructure** | Docker |

---

## 🚀 Quick Start

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Maamoun0/TaskFlow.git
   cd TaskFlow
   ```

2. **Start via Docker Compose (Recommended):**
   ```bash
   docker-compose up -d
   ```

*(For manual setup, refer to `DEPLOYMENT.md`)*

---

## 👨‍💻 Author

**Ahmed Maamoun**
- GitHub: [@Maamoun0](https://github.com/Maamoun0)
- LinkedIn: [Ahmed Maamoun](https://linkedin.com/in/your-linkedin-profile)

Engineered with surgical precision by Ahmed Maamoun.
