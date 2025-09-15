# Deudiario - Sistema de Gestión de Deudas

Este proyecto es una aplicación web para el seguimiento y gestión de deudas personales, permitiendo registrar tanto deudas propias como préstamos realizados a terceros.

## Tabla de Contenido

- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Ejecución](#ejecución)
- [Funcionalidades](#funcionalidades)
- [Decisiones Técnicas](#decisiones-técnicas)
- [Estructura del Proyecto](#estructura-del-proyecto)

## Requisitos Previos

- Node.js (v16.0.0 o superior)
- npm (v7.0.0 o superior)

## Instalación

1. Clona el repositorio:

   ```bash
   git clone <url-del-repositorio>
   cd app-deudas
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

## Ejecución

1. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

2. Abre tu navegador y navega a:
   ```
   http://localhost:5173
   ```

## Funcionalidades

- **Gestión de Deudas**: Crear, editar y eliminar registros de deudas.
- **Filtrado**: Filtrar deudas por estado (pendiente, pagada, vencida) y tipo (propias o de terceros).
- **Exportación**: Exportar datos a Excel para análisis adicional.
- **Informes**: Generar e imprimir informes detallados de deudas.
- **Interfaz Responsiva**: Adaptable a diferentes tamaños de pantalla.

## Decisiones Técnicas

### Frontend

- **React & TypeScript**: Desarrollo de componentes tipados para mayor robustez y mantenibilidad.
- **Material UI**: Framework de diseño utilizado para crear una interfaz moderna y responsiva.
- **Zustand**: Gestión de estado ligera y eficiente, alternativa a Redux.
- **React Router**: Navegación declarativa para una experiencia fluida.
- **XLSX**: Biblioteca para exportación de datos a formato Excel.
- **Date-fns**: Manipulación y formateo de fechas.
- **Vite**: Herramienta de compilación rápida para un desarrollo más eficiente.

### Arquitectura

- **Feature-First Structure**: Organización del código por funcionalidades en lugar de por tipos de archivo.
- **Container/Component Pattern**: Separación entre lógica de negocio y presentación.
- **Custom Hooks**: Encapsulamiento de lógica reutilizable en hooks personalizados.

### Validación de Datos

- **Validación en Tiempo Real**: Feedback inmediato al usuario durante la entrada de datos.
- **Validación Centralizada**: Lógica de validación consolidada para mantener la consistencia.

### UI/UX

- **Diseño Responsivo**: Adaptación a múltiples dispositivos mediante Media Queries y componentes flexibles.
- **Breadcrumbs**: Navegación intuitiva con indicadores de ubicación.
- **Feedback Visual**: Mensajes de error claros y estados visuales para indicar validez.
- **Tema Personalizado**: Paleta de colores consistente en toda la aplicación.

### Optimizaciones

- **Memoización**: Uso de React.memo y useCallback para evitar renderizados innecesarios.
- **Lazy Loading**: Carga diferida de componentes para mejorar el tiempo de inicio.

## Estructura del Proyecto

```
app-deudas/
├── public/
├── src/
│   ├── components/
│   │   └── common/
│   ├── context/
│   ├── features/
│   │   ├── dashboard-debs/
│   │   │   ├── components/
│   │   │   ├── containers/
│   │   │   ├── hooks/
│   │   │   ├── interfaces/
│   │   │   ├── pages/
│   │   │   └── store/
│   │   ├── login/
│   │   └── printable-reports/
│   ├── routes/
│   ├── utils/
│   │   ├── exporters/
│   │   └── formatters/
│   ├── App.tsx
│   └── index.tsx
└── package.json
```
