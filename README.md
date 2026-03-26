# Marvel Hospital Management System (HMS)

A professional, full-stack, Dockerized hospital management platform built with NestJS, React, and PostgreSQL.

## 🚀 Features

- **Auth & RBAC**: Secure JWT-based authentication with Role-Based Access Control (13+ roles).
- **Patient Registry**: Comprehensive patient demographics and MRN management.
- **Clinical EMR**: History, Vitals, Diagnosis, and Treatment tracking.
- **Specialized Gynae Modules**: ANC, Labor, and PNC specialized workflows for maternity care.
- **Appointments & Queue**: Slot-based booking and real-time patient queue management.
- **IPD & Bed Management**: Ward occupancy tracking, admissions, and discharge workflows.
- **Lab & Imaging**: Automated ordering and electronic results reporting.
- **Pharmacy**: Inventory management and prescription dispensing.
- **Billing**: POS-style invoicing, amount tracking, and payment status.
- **Healthcare Analytics**: Dashboard with key hospital performance indicators and CSV/PDF export.
- **Email Notifications**: Automated appointment confirmations via SMTP.

## 🛠️ Tech Stack

- **Backend**: Node.js, NestJS, TypeScript, Prisma ORM
- **Frontend**: React, TypeScript, Vite, Material UI (MUI)
- **Database**: PostgreSQL
- **DevOps**: Docker, Docker Compose

## 📦 Getting Started

### Prerequisites
- Docker & Docker Compose installed

### Installation & Startup

1. **Clone the repository**
2. **Setup environment variables**
   Create a `.env` file in the root directory (based on variables in `.env` if provided).
3. **Start the system**
   ```bash
   docker compose up --build
   ```
4. **Initialize the Database**
   Once the containers are running, run the migrations and seed script:
   ```bash
   docker exec -it marvel-backend npx prisma migrate dev --name init
   docker exec -it marvel-backend npm run prisma:seed
   ```
5. **Access the Application**
   - **Frontend**: `http://localhost:5173`
   - **Backend API**: `http://localhost:3000`

### Initial Admin Credentials
- **Email**: `admin@marvel.com`
- **Password**: `admin123`

## 🏥 Module Overview

- **Patients**: Manage the master patient registry.
- **Gynae**: Specialized care for obstetric and gynecological patients.
- **IPD**: Manage bed availability and inpatient admissions.
- **Billing**: Handle hospital finances and patient invoices.
- **Analytics**: High-level reporting for administrators.

## 📄 License
Internal use for Marvel Hospital.
