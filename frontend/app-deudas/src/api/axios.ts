import axios from "axios";

// Crear una instancia de axios con configuración personalizada
const api = axios.create({
  // Aquí puedes configurar tu URL base
  baseURL: "http://localhost:3000/api", // Ajusta esto según tu backend
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para las peticiones
api.interceptors.request.use(
  (config) => {
    // Puedes agregar el token de autenticación aquí si lo necesitas
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Si hay una fecha en los datos y estamos enviando a /debts o /debts/:id
    if (
      config.data &&
      config.data.fechaVencimiento &&
      (config.url?.includes("/debts/") || config.url === "/debts")
    ) {
      try {
        // Usar una fecha ISO estricta
        let fechaStr = config.data.fechaVencimiento;

        // Creamos una nueva fecha a partir del valor original
        const fechaOriginal = new Date(fechaStr);
        if (!isNaN(fechaOriginal.getTime())) {
          // Formato específico: YYYY-MM-DD (sin hora/timezone)
          const year = fechaOriginal.getFullYear();
          const month = String(fechaOriginal.getMonth() + 1).padStart(2, "0");
          const day = String(fechaOriginal.getDate()).padStart(2, "0");

          // Formato: YYYY-MM-DD (sin tiempo)
          config.data.fechaVencimiento = `${year}-${month}-${day}`;
        }
      } catch (error) {
        // Error silencioso
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para las respuestas
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Manejo global de errores
    if (error.response) {
      // El servidor respondió con un estado de error
      const errorMessage =
        error.response.data?.message || "Ha ocurrido un error";

      switch (error.response.status) {
        case 400:
          // Error de validación o solicitud incorrecta
          return Promise.reject(new Error(errorMessage));
        case 401:
          // Error de autenticación
          localStorage.removeItem("token");
          return Promise.reject(new Error("Sesión expirada o inválida"));
        case 403:
          // Error de autorización
          return Promise.reject(
            new Error("No tienes permisos para realizar esta acción")
          );
        case 404:
          // Recurso no encontrado
          return Promise.reject(new Error("Recurso no encontrado"));
        default:
          // Otros errores del servidor
          return Promise.reject(new Error(errorMessage));
      }
    }
    // Error de red u otros errores
    return Promise.reject(new Error("Error de conexión. Verifica tu internet"));
  }
);

export default api;
