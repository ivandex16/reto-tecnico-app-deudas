# Guía General de Ejecución y Descripción de Proyectos

Este repositorio contiene dos proyectos principales:

- **Backend**: API de gestión de deudas (`backend/api-deudas`)
- **Frontend**: Aplicación web para gestión de deudas (`frontend/app-deudas`)

A continuación se explica cómo ejecutar cada uno y se resumen sus funcionalidades y requisitos.

---

## 1. Backend: API de Gestión de Deudas

**Ubicación:** `backend/api-deudas`

### Descripción
API RESTful desarrollada con NestJS y PostgreSQL para gestionar deudas personales (propias y a favor). Permite registro de usuarios, autenticación, gestión de deudas y estadísticas.

### Requisitos Previos
- Node.js v18 o superior
- npm o pnpm
- NestJS CLI (`npm install -g @nestjs/cli`)
- Docker y Docker Compose (recomendado para la base de datos)
- PostgreSQL (opcional si no usas Docker)

### Instalación y Ejecución
1. **Clona el repositorio y entra a la carpeta:**
   ```bash
   git clone <url-del-repositorio>
   cd backend/api-deudas
   ```
2. **Instala dependencias:**
   ```bash
   npm install
   # o
   pnpm install
   ```
3. **Configura variables de entorno:**
   Crea un archivo `.env` en la raíz con los datos de conexión a la base de datos y el secreto JWT. Ejemplo:
   ```env
   DB_HOST=localhost
   DB_PORT=5433
   DB_NAME=deudasDB
   DB_USERNAME=ivandex
   DB_PASSWORD=postgres
   JWT_SECRET=tu_jwt_secret
   ```
4. **Inicia la base de datos:**
   - Usando Docker:
     ```bash
     docker-compose up -d
     ```
   - O crea la base de datos manualmente si tienes PostgreSQL local:
     ```sql
     CREATE DATABASE deudasDB;
     ```
5. **Ejecuta la API:**
   - Modo desarrollo:
     ```bash
     npm run start:dev
     ```
   - Modo producción:
     ```bash
     npm run build
     npm run start:prod
     ```
   La API estará disponible en `http://localhost:3000`.

### Endpoints y Funcionalidades
- **/auth/register**: Registro de usuario
- **/auth/login**: Login y obtención de JWT
- **/debts**: CRUD de deudas (requiere autenticación)
- **/debts/stats**: Estadísticas de deudas
- **/seed**: Poblar la base de datos con datos de prueba (solo desarrollo)

---

## 2. Frontend: Deudiario - Sistema de Gestión de Deudas

**Ubicación:** `frontend/app-deudas`

### Descripción
Aplicación web desarrollada con React y TypeScript para el seguimiento y gestión de deudas personales. Permite registrar deudas, filtrar, exportar datos y generar informes.

### Requisitos Previos
- Node.js v16.0.0 o superior
- npm v7.0.0 o superior

### Instalación y Ejecución
1. **Clona el repositorio y entra a la carpeta:**
   ```bash
   git clone <url-del-repositorio>
   cd frontend/app-deudas
   ```
2. **Instala dependencias:**
   ```bash
   npm install
   ```
3. **Ejecuta la aplicación:**
   ```bash
   npm run dev
   ```
   Accede a `http://localhost:5173` en tu navegador.

### Funcionalidades
- Gestión de deudas: crear, editar, eliminar
- Filtrado por estado y tipo
- Exportación a Excel
- Informes imprimibles
- Interfaz responsiva y moderna

### Decisiones Técnicas
- React + TypeScript, Material UI, Zustand, React Router, XLSX, Date-fns, Vite
- Arquitectura feature-first y patrones container/component
- Validación en tiempo real y centralizada
- Optimización con memoización y lazy loading

---

## Estructura del Repositorio
```
backend/
  api-deudas/
    ...
frontend/
  app-deudas/
    ...
```

Para más detalles sobre endpoints, estructura y decisiones técnicas, revisa los README específicos en cada carpeta de proyecto.
