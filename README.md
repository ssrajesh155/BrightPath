# BrightPath — Class 10 3D Mathematics Learning Platform

Interactive 3D supplementary learning platform for CBSE Class 10 Mathematics, starting with **Chapter 1: Real Numbers**.

## Tech Stack
- **Frontend (`frontend/`):** React 19, Vite, Tailwind CSS v4, Three.js, React Three Fiber, Drei, GSAP, KaTeX, React Router, Lucide Icons
- **Backend (`backend/`):** Java 24, Spring Boot 3.5, Spring Data JPA, Flyway, REST APIs
- **Database:** MySQL 8 (`db/migration/V1__init_schema.sql` & `V2__seed_ch01_real_numbers.sql`)

## Run Locally

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

### Backend (requires MySQL running locally)
Create a database named `brightpath` (or configure `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` env vars):
```sql
CREATE DATABASE brightpath CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```
Then start Spring Boot:
```bash
cd backend
mvn spring-boot:run
```
Flyway automatically applies schema and seed migrations on startup.

## Development Status
- **Milestone 1 (Complete):** Project architecture, Spring Boot + MySQL schema & seed, design system, KaTeX integration, interactive 3D hero scene, and responsive homepage.
- **Milestone 2:** Full Class 10 Mathematics dashboard & chapter grid.
- **Milestone 3:** Chapter 1 interactive timeline & solution player engine.
- **Milestone 4:** All 5 topic explanations (simple English) & 3D visual lessons.
- **Milestone 5:** All 4 NCERT exercises (18 main questions, 46 solvable items) with verified solutions & synced animations.
- **Milestone 6:** Independent practice mode & persisted progress tracking.
- **Milestone 7:** Full desktop/mobile QA & optimization.

See `docs/question-verification-checklist.md` for the full NCERT question checklist.
