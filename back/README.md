# 🎯 Job Application Platform API

REST API for Job Vacancy Management and Applications
NestJS • TypeScript • PostgreSQL • Docker

## 📌 Descripción general del proyecto

Este proyecto consiste en el desarrollo de una API REST backend utilizando Node.js con NestJS, cuyo objetivo es construir una plataforma de postulación a vacantes de empleabilidad que permita centralizar la gestión de vacantes laborales y el proceso de postulación de los coders.

Actualmente, las vacantes se comparten a través de canales no centralizados, lo que genera baja visibilidad, falta de trazabilidad y dependencia del equipo de empleabilidad. Esta plataforma busca resolver estos problemas mediante una solución backend robusta, segura, escalable y bien estructurada.

---

## ✨ Features

### 👥 Roles del sistema
El sistema maneja tres roles claramente definidos:
- **Coder**: Puede registrarse, autenticarse, consultar vacantes y postularse.
- **Gestor**: Puede crear y administrar vacantes, definir cupos, activar/inactivar vacantes y consultar postulaciones.
- **Administrador**: Acceso total a todos los recursos del sistema.

### 🔐 Autenticación y autorización
- **JWT**: Autenticación segura.
- **API Key**: Protección adicional mediante header `X-API-KEY`.
- **Guards**: Validación de JWT, API Key y Roles.

### 🗄️ Persistencia de datos
- **PostgreSQL**: Base de datos relacional.
- **TypeORM**: ORM para gestión de entidades (User, Vacancy, Application).

### ✅ Validaciones & Interceptores
- **DTOs & class-validator**: Validación estricta de datos de entrada.
- **Global Interceptor**: Respuestas estandarizadas en formato JSON:
  ```json
  {
    "success": true,
    "data": {},
    "message": "Operación exitosa"
  }
  ```

---

## 🛠 Tech Stack

- **Framework**: NestJS
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: TypeORM
- **Authentication**: JWT + Passport
- **Documentation**: Swagger/OpenAPI
- **Containerization**: Docker & Docker Compose

---

## 🚀 Quick Start

### With Docker (Recommended)

1. **Start services**:
   ```bash
   docker-compose up -d
   ```

2. **Seed database** (Creates default roles and users):
   ```bash
   pnpm run seed
   ```

3. **View logs**:
   ```bash
   docker-compose logs -f
   ```

### Local Development

1. **Install dependencies**:
   ```bash
   pnpm install
   ```

2. **Configure Environment**:
   Copy `.env.example` to `.env` and adjust if necessary.

3. **Start Database**:
   Ensure PostgreSQL is running (or use `docker-compose up -d job_platform_db`).

4. **Run Seed**:
   ```bash
   pnpm run seed
   ```

5. **Start App**:
   ```bash
   pnpm run start:dev
   ```

---

## 📚 API Documentation

Access interactive Swagger documentation at:
**http://localhost:3003/api**

### Quick Reference

| Endpoint | Method | Description | Auth |
|----------|--------|-------------|------|
| `/auth/register` | POST | Register new user | Public |
| `/auth/login` | POST | Login and get JWT | Public |
| `/vacancies` | GET | List vacancies | Auth (Coder) |
| `/vacancies` | POST | Create vacancy | Auth (Gestor) |
| `/applications` | POST | Apply for vacancy | Auth (Coder) |

### Test Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** | `admin@jobplatform.com` | `AdminPass123` |
| **Gestor** | `gestor@jobplatform.com` | `GestorPass123` |
| **Coder** | `coder@jobplatform.com` | `CoderPass123` |

---

## 📋 Reglas de Negocio (Business Rules)

1. **Unicidad**: Un coder no puede postularse dos veces a la misma vacante.
2. **Cupos**: No se permiten postulaciones cuando el cupo está completo.
3. **Límite**: Un coder no puede tener más de tres postulaciones activas.
4. **Validación**: Solo se permite postular si la vacante existe, está activa y hay cupo.
5. **Permisos**: El rol coder no puede crear ni modificar vacantes.

---

## 📂 Project Structure

```
src/
├── auth/              # Authentication (Login, Register, JWT)
├── users/             # User & Role management
├── vacancies/         # Vacancy management (CRUD, Logic)
├── applications/      # Application process & business rules
├── common/            # Shared guards, decorators, interceptors
├── config/            # Configuration files
└── database/          # Seeds and migrations
```

---

## 🔐 Security Headers

All requests to protected endpoints must include:
- `X-API-KEY`: `api-key` (default in .env)
- `Authorization`: `Bearer <your-jwt-token>`

---

## 📦 Entregables

- **Repositorio**: GitHub
- **Frontend Básico**: `client/index.html` (consume endpoints)
- **Tests**: `pnpm test` (Unit tests for business logic)
