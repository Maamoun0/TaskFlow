# TaskFlow 🚀
A premium, full-stack Task Management application built with Next.js, Node.js, and Prisma.

<p align="center">
  <img src="github_assets/logo.png" alt="TaskFlow Logo" width="200" />
</p>

## Overview
TaskFlow is designed to streamline your productivity with a modern, intuitive interface and a robust backend. Whether you're managing personal projects or collaborating with a team, TaskFlow provides the tools you need to stay organized and efficient.

### Landing Page
![Landing Page](github_assets/landing.png)

### Authentication
![Authentication](github_assets/auth.png)

### Internal Dashboard
![Dashboard](github_assets/dashboard.png)

### Task Management
![Tasks](github_assets/dashboard_tasks.png)

### Calendar View
![Calendar](github_assets/dashboard_calendar.png)

### User Settings
![Settings](github_assets/dashboard_settings.png)

## Features ✨
- **Dynamic Kanban Board**: Organise tasks visually with drag-and-drop functionality.
- **Real-time Updates**: Stay synced with your team instantly.
- **Secure Authentication**: Built with JWT for safe and reliable user access.
- **Task Analytics**: Detailed statistics to track your progress and productivity.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop devices.
- **Dark Mode Support**: Aesthetic and eye-friendly dark interface.
- **Automated Notifications**: Email alerts via Nodemailer for task deadlines and updates.

## Tech Stack 🛠️

### Frontend
- **Framework**: [Next.js 15+](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/) & [Radix UI](https://www.radix-ui.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database ORM**: [Prisma](https://www.prisma.io/)
- **Database**: PostgreSQL / SQLite
- **Security**: JWT (JSON Web Tokens) & Bcrypt
- **Emailing**: Nodemailer

### Infrastructure
- **Containerization**: Docker & Docker Compose

## Getting Started 🚀

### Prerequisites
- Node.js (v18+)
- Docker (optional, for rapid deployment)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Maamoun/TaskFlow.git
   cd TaskFlow
   ```

2. **Backend Setup**:
   ```bash
   cd backend
   npm install
   # Configure your .env file
   # cp .env.example .env
   npx prisma migrate dev
   npm run dev
   ```

3. **Frontend Setup**:
   ```bash
   cd ../frontend
   npm install
   # Configure your .env.local file
   # cp .env.example .env.local
   npm run dev
   ```

## Docker Deployment 🐳
Run the entire stack with a single command:
```bash
docker-compose up --build
```

## License 📜
This project is licensed under the MIT License.

---
Created with ❤️ by Maamoun.
