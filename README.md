# NestJS PostgreSQL Prisma Todo List API

<p align="center">
  <a href="https://nestjs.com/" target="_blank">
    <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="NestJS Logo" />
  </a>
</p>

<p align="center">
  A professional backend REST API built using <b>NestJS</b>, <b>PostgreSQL</b>, and <b>Prisma ORM</b>.
</p>

---

## 📌 Description

This project is a production-ready backend API developed with **NestJS (TypeScript)**.  
It uses **PostgreSQL** as the database and **Prisma ORM** for database access.  
Authentication is implemented using **JWT & Passport**, following clean architecture and best practices.

---

## 🚀 Features

- NestJS v11
- PostgreSQL database
- Prisma ORM
- JWT Authentication
- Password hashing with bcrypt
- DTO validation (class-validator)
- Modular & scalable architecture
- Unit & E2E testing
- ESLint & Prettier configured

---

## 🛠 Tech Stack

- Node.js
- NestJS
- TypeScript
- PostgreSQL
- Prisma ORM
- Passport + JWT
- Jest & Supertest

---

## ✅Prerequisites

Node.js (v18+)
npm
PostgreSQL


Optional (Recommended)
npm install -g @nestjs/cli

⚙️ Environment Variables

###Create a .env file in the project root:

DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/todo_db"
JWT_SECRET="your_jwt_secret_key"
JWT_EXPIRES_IN="1d"
PORT=3000


## 📦 Installation

Clone the repository:

git clone https://github.com/your-username/nestJs_postgresql_prisma_todolist_api.git
cd nestJs_postgresql_prisma_todolist_api


Install dependencies:
npm install

## 🗄 Prisma Setup

Generate Prisma client:
npx prisma generate


Run database migrations:
npx prisma migrate dev


(Optional) Open Prisma Studio:

npx prisma studio

▶️ Running the Application
Development Mode
npm run start:dev


### 🚀 Deployment

##### Before deployment:

npm run build


## You can deploy this project using:

Render
Railway
AWS
DigitalOcean
Docker
PM2

NestJS deployment guide:
https://docs.nestjs.com/deployment

## 👤Author

Rehman Ahmed
Backend Developer (NestJS)