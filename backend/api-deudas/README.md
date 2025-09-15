# API de Gestión de Deudas

Esta API permite gestionar deudas personales, tanto propias como a favor, implementada con NestJS y PostgreSQL.

## Requisitos Previos

- Node.js (v18 o superior)
- npm o pnpm
- NestJS CLI (`npm install -g @nestjs/cli`)
- Docker y Docker Compose
- PostgreSQL (si no usas Docker)

### Instalación de NestJS CLI

```bash
# Instalar NestJS CLI globalmente
npm install -g @nestjs/cli

# Verificar la instalación
nest --version
```

El CLI de NestJS es necesario para:

- Ejecutar el proyecto en modo desarrollo
- Generar nuevos componentes (controladores, servicios, etc.)
- Compilar el proyecto
- Ejecutar pruebas

## Instalación y Configuración

### 1. Clonar el Repositorio

```bash
git clone <url-del-repositorio>
cd api-deudas
```

### 2. Instalar Dependencias

```bash
npm install
# o si usas pnpm
pnpm install
```

### 3. Configuración de Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# Database
DB_HOST=localhost
DB_PORT=5433        # Puerto mapeado en docker-compose
DB_NAME=deudasDB    # Nombre de la base de datos en docker-compose
DB_USERNAME=ivandex # Usuario configurado en docker-compose
DB_PASSWORD=postgres

# JWT
JWT_SECRET=tu_jwt_secret
```

### 4. Iniciar la Base de Datos

#### Opción A: Usando Docker (Recomendado)

```bash
# Inicia la base de datos PostgreSQL
docker-compose up -d
```

#### Opción B: PostgreSQL Local

Si ya tienes PostgreSQL instalado, crea una base de datos:

```sql
CREATE DATABASE deudasDB;
```

**Nota**: Las migraciones y la estructura de la base de datos se crean automáticamente al iniciar la aplicación gracias a la configuración de TypeORM con `synchronize: true`.

### 5. Iniciar la Aplicación

```bash
# Modo desarrollo
npm run start:dev

# Modo producción
npm run build
npm run start:prod
```

La aplicación estará disponible en `http://localhost:3000` por defecto. El puerto se puede configurar en el archivo `.env` usando la variable `PORT`.

## Endpoints de la API

### Datos de Prueba (Seed)

La API incluye un endpoint para generar datos de prueba automáticamente:

- **GET** `/seed`: Genera datos de prueba

Este endpoint:

1. Limpia la base de datos (elimina todos los datos existentes)
2. Crea usuarios de prueba:
   - 7 usuarios regulares con rol 'user':
     - Juan Pérez (juan@example.com)
     - María García (maria@example.com)
     - Carlos López (carlos@example.com)
     - Ana Martínez (ana@example.com)
     - Luis Rodríguez (luis@example.com)
     - Sofía Fernández (sofia@example.com)
     - Pedro Sánchez (pedro@example.com)

   **Credenciales de acceso:**

   ```
   Usuarios regulares:
   - Email: cualquiera de los listados arriba
   - Contraseña: Abc1234

   Usuario administrador:
   - Email: admin@example.com
   - Contraseña: Abc1234
   ```

3. Crea deudas de prueba:
   - Cada usuario regular tiene asignada una deuda específica
   - Mezcla de deudas propias y deudas a favor
   - Montos variados entre 350€ y 2500€
   - Estados iniciales como PENDIENTE
   - Fechas de vencimiento a 30 días
   - Notas y descripciones detalladas

> **Nota**: Use este endpoint solo en desarrollo para poblar la base de datos con datos de prueba. No use en producción ya que elimina todos los datos existentes.

### Autenticación

- **POST** `/auth/register`: Registro de nuevo usuario

  ```json
  {
    "email": "user@example.com", // string, formato email válido
    "password": "Abc123!" // string, mínimo 6 caracteres
  }
  ```

- **POST** `/auth/login`: Inicio de sesión
  ```json
  {
    "email": "user@example.com",
    "password": "Abc123!"
  }
  ```

### Deudas

Todos los endpoints de deudas requieren autenticación. Incluir el token JWT en el header:
`Authorization: Bearer <token>`

#### Gestión de Deudas

- **POST** `/debts/create`: Crear nueva deuda

  ```json
  {
    "concepto": "Préstamo", // string, requerido
    "monto": 1000, // number, requerido, mínimo 0
    "fechaVencimiento": "2025-12-31", // string ISO8601, opcional
    "esDeudaPropia": true, // boolean, requerido
    "nombreContraparte": "Juan Pérez", // string, requerido
    "notas": "Opcional", // string, opcional
    "estado": "PENDIENTE" // enum (PENDIENTE|PAGADA), opcional
  }
  ```

- **GET** `/debts`: Listar todas las deudas
  - Filtros opcionales:
    - `?estado=PENDIENTE|PAGADA`
    - `?esDeudaPropia=true|false`

- **GET** `/debts/:id`: Obtener deuda específica

- **PATCH** `/debts/:id`: Actualizar deuda

  ```json
  {
    "estado": "PAGADA",
    "notas": "Actualización"
  }
  ```

  **Nota**: No se permite modificar una deuda que ya está marcada como pagada. El sistema devolverá un error 400 (Bad Request) con el mensaje "No se puede modificar una deuda que ya está pagada".

- **DELETE** `/debts/:id`: Eliminar deuda

#### Estadísticas

- **GET** `/debts/stats`: Obtener estadísticas
  ```json
  {
    "totalDeudasPagadas": 5,
    "montoTotalDeudasPagadas": 2500,
    "totalDeudasPendientes": 3,
    "saldoPendientePagar": 1500,
    "saldoPendienteCobrar": 1000,
    "cantidadDeudasPropias": 4,
    "cantidadDeudasAFavor": 4
  }
  ```

## Pruebas

### Ejecutar las Pruebas

```bash
# Ejecutar todas las pruebas unitarias
npm run test

# Ejecutar un archivo específico de pruebas
npm run test src/deudas/deudas.service.spec.ts

# Ejecutar pruebas en modo watch (útil durante el desarrollo)
npm run test:watch

# Ejecutar pruebas end-to-end
npm run test:e2e

# Generar reporte de cobertura
npm run test:cov
```

### Estructura de las Pruebas

- `src/**/*.spec.ts`: Pruebas unitarias junto a los archivos que prueban
- `test/`: Pruebas e2e
  - `app.e2e-spec.ts`: Pruebas de integración

### Cobertura de Pruebas

El reporte de cobertura se genera en la carpeta `coverage/`. Para verlo:

1. Ejecutar `npm run test:cov`
2. Abrir `coverage/lcov-report/index.html` en el navegador

### Ejemplos de Tests

Los tests unitarios cubren:

- Servicios: Lógica de negocio
- Controladores: Endpoints y validaciones
- DTOs: Validaciones de datos
- Guardias: Autenticación y autorización

```typescript
// Ejemplo de test unitario (deudas.service.spec.ts)
describe('DeudasService', () => {
  it('should return correct stats for user', async () => {
    const result = await service.getDeudaStats(userId);
    expect(result).toEqual({
      totalDeudasPagadas: 5,
      montoTotalDeudasPagadas: 1000,
      totalDeudasPendientes: 3,
      // ...otros campos
    });
  });
});
```

## Scripts y Comandos Disponibles

### Scripts NPM

- `npm run start:dev`: Inicia el servidor en modo desarrollo
- `npm run build`: Compila el proyecto
- `npm run start:prod`: Inicia el servidor en modo producción
- `npm run lint`: Ejecuta el linter
- `npm run test`: Ejecuta las pruebas unitarias
- `npm run test:e2e`: Ejecuta las pruebas end-to-end
- `npm run test:cov`: Genera el reporte de cobertura de pruebas

### Comandos del CLI de NestJS

```bash
# Generar un nuevo controlador
nest g controller nombre-controlador

# Generar un nuevo servicio
nest g service nombre-servicio

# Generar un nuevo módulo
nest g module nombre-modulo

# Generar un nuevo recurso completo (CRUD)
nest g resource nombre-recurso

# Generar un nuevo DTO
nest g class nombre/dto/nombre-dto --no-spec

# Generar una nueva entidad
nest g class nombre/entities/nombre-entity --no-spec
```

Los comandos del CLI ayudan a mantener una estructura consistente y seguir las mejores prácticas de NestJS.

## Estructura del Proyecto

```
api-deudas/
├── src/
│   ├── auth/           # Módulo de autenticación
│   ├── deudas/         # Módulo de deudas
│   ├── app.module.ts   # Módulo principal
│   └── main.ts         # Punto de entrada
├── test/               # Pruebas e2e
├── docker-compose.yaml # Configuración de Docker
└── package.json
```

## Orden de Ejecución

1. Iniciar la base de datos:

   ```bash
   docker-compose up -d
   ```

2. Instalar dependencias:

   ```bash
   npm install
   ```

3. Configurar variables de entorno:
   - Copiar `.env.example` a `.env`
   - Ajustar las variables según tu entorno

4. Iniciar la aplicación:
   ```bash
   npm run start:dev
   ```

## Consideraciones de Seguridad

- Todas las rutas de deudas requieren autenticación
- Las contraseñas se almacenan hasheadas
- Los tokens JWT expiran en 24 horas
- Solo se puede acceder a las deudas propias

## Detalles Técnicos

### Arquitectura

El proyecto sigue una arquitectura modular basada en NestJS con los siguientes componentes principales:

#### Módulos

- **AuthModule**: Gestión de autenticación y autorización
- **DeudasModule**: Gestión de deudas y estadísticas
- **AppModule**: Módulo raíz que integra todos los componentes

#### Capas de la Aplicación

1. **Controllers**: Manejo de rutas y validación de requests
2. **Services**: Lógica de negocio
3. **Entities**: Modelos de datos y relaciones
4. **DTOs**: Objetos de transferencia de datos y validación
5. **Guards**: Protección de rutas y autorización
6. **Decorators**: Funcionalidades personalizadas reutilizables

### Base de Datos y Caché

#### Base de Datos Principal

- **ORM**: TypeORM
- **Tipo**: PostgreSQL
- **Migraciones**: Automáticas (`synchronize: true`)
- **Relaciones**:
  - Usuario -> Deudas (One-to-Many)
  - Deuda -> Usuario (Many-to-One)

#### Sistema de Caché

La API implementa un sistema de caché en memoria que simula el comportamiento de Redis o DynamoDB para mejorar el rendimiento.

##### Arquitectura del Caché

- **Tipo**: Caché en memoria (InMemoryCache)
- **Patrón**: Singleton para gestión de estado compartido
- **Módulo**: Global para acceso desde cualquier parte de la aplicación

##### Características

- **TTL (Time To Live)**:
  - Configurable por operación
  - Valor por defecto: 5 minutos
  - Invalidación automática al expirar
- **Estructura de Claves**:
  - Formato: `{prefijo}:{param1}:{param2}`
  - Ejemplo: `deudas:userId:filters`
- **Tipos de Datos**:
  - Tipado fuerte con TypeScript
  - Soporte para cualquier estructura de datos serializable

##### Operaciones Cacheadas

1. **Listado de Deudas**

   ```typescript
   // Clave: deudas:${userId}:${filterHash}
   // TTL: 5 minutos
   GET /deudas?estado=PENDIENTE
   ```

2. **Deuda Individual**
   ```typescript
   // Clave: deuda:${id}:${userId}
   // TTL: 5 minutos
   GET /deudas/:id
   ```

##### Invalidación del Caché

El caché se invalida automáticamente en los siguientes casos:

- Expiración del TTL
- Modificación de una deuda
- Eliminación de una deuda
- Creación de una nueva deuda

##### Ventajas

- Reducción de carga en la base de datos
- Mejora en tiempos de respuesta
- Fácil migración a Redis/DynamoDB
- Sin dependencias externas adicionales

##### Uso en Desarrollo

El sistema de caché está implementado como un servicio independiente, lo que permite:

- Pruebas unitarias sencillas
- Fácil modificación de la lógica de caché
- Monitoreo de hits/misses mediante logs
- Configuración flexible del TTL

##### Ejemplos de Implementación

1. **Inyección del Servicio de Caché**

```typescript
@Injectable()
export class DeudasService {
  constructor(
    private readonly cacheService: CacheService,
    // ... otros servicios
  ) {}
}
```

2. **Uso del Caché en Consultas**

```typescript
async findOne(id: number, userId: string) {
  // Generar clave de caché
  const cacheKey = this.cacheService.generateKey('deuda', id.toString(), userId);

  // Intentar obtener del caché
  const cachedDeuda = await this.cacheService.get<Deuda>(cacheKey);
  if (cachedDeuda) {
    return cachedDeuda;
  }

  // Si no está en caché, obtener de la base de datos
  const deuda = await this.deudaRepository.findOne({/*...*/});

  // Guardar en caché para futuras consultas
  if (deuda) {
    await this.cacheService.set(cacheKey, deuda, { ttl: 300 }); // 5 minutos
  }

  return deuda;
}
```

3. **Invalidación del Caché**

```typescript
async update(id: number, updateDeudaDto: UpdateDeudaDto) {
  // Actualizar en base de datos
  const deuda = await this.deudaRepository.update(/*...*/);

  // Invalidar caché
  const cacheKey = this.cacheService.generateKey('deuda', id.toString());
  await this.cacheService.delete(cacheKey);

  return deuda;
}
```

### Seguridad

1. **Autenticación**:
   - JWT (JSON Web Tokens)
   - Tokens con expiración de 24 horas
   - Passwords hasheados con bcrypt

2. **Autorización**:
   - Guards personalizados
   - Decoradores de roles
   - Validación de propiedad de recursos

3. **Validación de Datos**:
   - Class-validator para DTOs
   - Pipes de transformación personalizados
   - Validación de tipos y formatos

### Patrones Implementados

1. **Repository Pattern**:
   - Abstracción de la capa de datos
   - Queries optimizados con QueryBuilder
   - Manejo centralizado de transacciones

2. **DTO Pattern**:
   - Validación de entrada/salida
   - Transformación de datos
   - Documentación de interfaces

3. **Dependency Injection**:
   - Inyección de repositorios
   - Servicios modulares
   - Testing facilitado

4. **Guard Pattern**:
   - Protección de rutas
   - Validación de roles
   - Control de acceso

### Manejo de Errores

1. **Excepciones HTTP**:
   - BadRequestException
   - UnauthorizedException
   - NotFoundException
   - InternalServerErrorException

2. **Filtros de Excepciones**:
   - Formateo consistente de errores
   - Logging centralizado
   - Respuestas estructuradas

3. **Validaciones de Negocio**:
   - Validación de estados de deudas
   - Verificación de propiedad
   - Control de modificaciones

### Optimizaciones

1. **Queries**:
   - Uso de QueryBuilder para consultas complejas
   - Eager/Lazy loading según necesidad
   - Indices en campos clave

2. **Caché**:
   - Caché de consultas frecuentes
   - Estrategias de invalidación
   - Configuración por endpoint

3. **Performance**:
   - Paginación en listados
   - Filtros optimizados
   - Transacciones eficientes

### Consideraciones de Escalabilidad

1. **Horizontal**:
   - Stateless para múltiples instancias
   - Configuración por variables de entorno
   - Docker para containerización

2. **Vertical**:
   - Queries optimizados
   - Manejo eficiente de memoria
   - Logging configurable

## Licencia

[MIT licensed](LICENSE)
