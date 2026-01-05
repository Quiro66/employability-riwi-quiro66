# 🚀 Job Application Platform - Frontend

Modern, Responsive Job Board Interface
Astro • React • Tailwind CSS • Vite

## 📌 Descripción general del proyecto

Este es el frontend de la plataforma de empleabilidad RIWI. Proporciona una interfaz de usuario intuitiva y de alto rendimiento para que los coders busquen y apliquen a vacantes, y para que los gestores y administradores manejen el flujo de talento de manera eficiente.

La aplicación está construida con **Astro** para un rendimiento óptimo y **React** para la interactividad dinámica, utilizando **Tailwind CSS** para un diseño premium y moderno.

---

## ✨ Features

### 🎨 Experiencia de Usuario (UX)
- **Diseño Premium**: Interfaz moderna con animaciones sutiles y micro-interacciones.
- **Responsive Design**: Totalmente adaptado para móviles, tablets y escritorio.
- **Dashboards Personalizados**: Vistas únicas según el rol del usuario (Admin, Gestor, Coder).
- **Feedback en Tiempo Real**: Estados de carga, mensajes de error y confirmaciones de éxito.

### 👥 Vistas por Rol
- **Coder/Agente**:
  - Exploración de vacantes con filtros avanzados.
  - Postulación en un solo clic (sin recargas de página).
  - Seguimiento del estado de postulaciones.
- **Gestor**:
  - Panel de administración de vacantes.
  - Creación rápida de ofertas.
  - Revisión y cambio de estado de candidatos.
- **Administrador**:
  - Control total de usuarios y roles.
  - Gestión global de la plataforma.

### 🔐 Seguridad y Flujo
- **Protección de Rutas**: Acceso restringido según autenticación y roles.
- **Persistencia de Sesión**: Manejo seguro de JWT en `localStorage`.
- **Redirección Inteligente**: Flujo optimizado desde el login hasta la acción deseada.

---

## 🛠 Tech Stack

- **Framework**: [Astro](https://astro.build/)
- **UI Library**: [React](https://reactjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: React Hooks (useState, useEffect)
- **API Client**: Fetch API (Estandarizado en `api.js`)
- **Icons/Media**: Lucide Icons & Custom SVG

---

## 🚀 Quick Start

### Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment**:
   Copy `.env.example` to `.env` and set your API URL:
   ```env
   PUBLIC_API_URL=http://localhost:3003
   ```

3. **Start Dev Server**:
   ```bash
   npm run dev
   ```

4. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 📂 Project Structure

```
src/
├── components/        # Componentes React (UI, Forms, Lists)
├── layouts/           # Layouts de Astro (MainLayout)
├── pages/             # Rutas de la aplicación (Astro Pages)
├── services/          # Lógica de API y autenticación (api.js)
└── styles/            # Estilos globales y Tailwind config
```

---

## 📋 Flujos Principales

### 1. Registro e Inicio de Sesión
El usuario aterriza en la página principal (`/`), que sirve como login. Una vez autenticado, es redirigido a `/vacancies` o a su panel correspondiente.

### 2. Proceso de Postulación
Los coders pueden ver detalles de una vacante y aplicar directamente. El botón cambia de estado a "Postulado" instantáneamente sin recargar la página, mejorando la retención del usuario.

### 3. Panel Administrativo
Los administradores y gestores tienen acceso a herramientas de CRUD para vacantes, usuarios y postulaciones, centralizando toda la operación en una sola interfaz.

---

## 🔐 Configuración de API

La comunicación con el backend se centraliza en `src/services/api.js`. Este servicio maneja automáticamente:
- Inserción de `X-API-KEY`.
- Inserción del token `Bearer` en cabeceras.
- Manejo estandarizado de errores del servidor.

---

## 📦 Entregables

- **Código Fuente**: Repositorio optimizado.
- **Build**: Carpeta `dist/` lista para despliegue estático.
- **Documentación**: Este README detallado.
