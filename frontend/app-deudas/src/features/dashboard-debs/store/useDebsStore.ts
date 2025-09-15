import { create } from "zustand";
import api from "../../../api/axios";
import type { Deuda, DeudasFilters, DeudasResponse } from "../interfaces";

interface DebsState {
  deudas: Deuda[];
  totales: {
    cantidadDeudas: number;
    montoTotal: number;
  } | null;
  filters: DeudasFilters;
  isLoading: boolean;
  error: string | null;
  selectedDeudas: number[];
  fetchDeudas: (filters?: DeudasFilters) => Promise<void>;
  createDeuda: (deuda: Omit<Deuda, "id">) => Promise<void>;
  updateDeuda: (id: number, deuda: Partial<Deuda>) => Promise<void>;
  deleteDeudas: (ids: number[]) => Promise<void>;
  setSelectedDeudas: (ids: (string | number)[]) => void;
  setFilters: (filters: DeudasFilters) => void;
  clearError: () => void;
}

export const useDebsStore = create<DebsState>((set, get) => ({
  deudas: [],
  totales: null,
  filters: {},
  isLoading: false,
  error: null,
  selectedDeudas: [],

  // Limpiar errores
  clearError: () => set({ error: null }),

  // Actualizar filtros
  setFilters: (newFilters: DeudasFilters) => {
    // Si el objeto está vacío o todas las propiedades son undefined, limpiar todos los filtros
    if (
      Object.keys(newFilters).length === 0 || 
      Object.values(newFilters).every(val => val === undefined)
    ) {
      set({ filters: {} });
    } else {
      set((state) => ({ filters: { ...state.filters, ...newFilters } }));
    }
  },

  // Obtener todas las deudas
  fetchDeudas: async (filters?: DeudasFilters) => {
    set({ isLoading: true, error: null });
    try {
      const queryParams = new URLSearchParams();

      if (filters?.esDeudaPropia !== undefined) {
        queryParams.set("esDeudaPropia", filters.esDeudaPropia.toString());
      }
      if (filters?.estado) {
        queryParams.set("estado", filters.estado);
      }

      const query = queryParams.toString();
      // Asegurarse de usar la URL correcta para el endpoint
      const url = `/debts${query ? `?${query}` : ""}`;

      const response = await api.get<DeudasResponse>(url);
      console.log("Raw API response:", response.data);

      // Extraemos las deudas y totales de la respuesta
      // Si la respuesta es un array, asumimos que son deudas directamente
      if (Array.isArray(response.data)) {
        console.log("Datos recibidos (array):", response.data);
        if (response.data.length > 0) {
          console.log("Ejemplo de monto recibido:", response.data[0].monto);
          console.log("Tipo de monto recibido:", typeof response.data[0].monto);
        }

        // Asegurar que todos los montos sean números
        const deudasProcesadas = response.data.map((deuda) => {
          // Verificar si el monto es numérico, y si no, convertirlo
          let montoNumerico = deuda.monto;

          console.log(
            "Monto en fetchDeudas array (original):",
            montoNumerico,
            "tipo:",
            typeof montoNumerico
          );

          if (typeof montoNumerico === "string") {
            montoNumerico = parseFloat(montoNumerico);
          } else if (montoNumerico === null || montoNumerico === undefined) {
            montoNumerico = 0;
          } else {
            montoNumerico = Number(montoNumerico);
          }

          if (isNaN(montoNumerico)) {
            montoNumerico = 0;
          }

          console.log(
            "Monto en fetchDeudas array (procesado):",
            montoNumerico,
            "tipo:",
            typeof montoNumerico
          );

          return {
            ...deuda,
            monto: montoNumerico,
          };
        });

        console.log("Deudas procesadas:", deudasProcesadas);

        set({ deudas: deudasProcesadas, totales: null, isLoading: false });
        return;
      }

      // Si tenemos la estructura esperada con deudas y totales
      if (response.data && "deudas" in response.data) {
        const { deudas, totales } = response.data;
        console.log("Datos recibidos (objeto):", deudas);
        if (deudas.length > 0) {
          console.log("Ejemplo de monto recibido:", deudas[0].monto);
          console.log("Tipo de monto recibido:", typeof deudas[0].monto);
        }

        // Asegurar que todos los montos sean números
        const deudasProcesadas = deudas.map((deuda) => {
          // Verificar si el monto es numérico, y si no, convertirlo
          let montoNumerico = deuda.monto;

          console.log(
            "Monto en fetchDeudas (original):",
            montoNumerico,
            "tipo:",
            typeof montoNumerico
          );

          if (typeof montoNumerico === "string") {
            montoNumerico = parseFloat(montoNumerico);
          } else if (montoNumerico === null || montoNumerico === undefined) {
            montoNumerico = 0;
          } else {
            montoNumerico = Number(montoNumerico);
          }

          if (isNaN(montoNumerico)) {
            montoNumerico = 0;
          }

          console.log(
            "Monto en fetchDeudas (procesado):",
            montoNumerico,
            "tipo:",
            typeof montoNumerico
          );

          return {
            ...deuda,
            monto: montoNumerico,
          };
        });

        console.log("Deudas procesadas:", deudasProcesadas);

        set({ deudas: deudasProcesadas, totales, isLoading: false });
        return;
      }

      // Si nada de lo anterior funciona, usamos la respuesta completa como deudas
      set({
        deudas: response.data as unknown as Deuda[],
        totales: null,
        isLoading: false,
      });
    } catch (error: any) {
      const message =
        error.response?.data?.message || "Error al cargar las deudas";
      set({ error: message, isLoading: false });
    }
  },

  // Crear una nueva deuda
  createDeuda: async (deuda: Omit<Deuda, "id">) => {
    set({ error: null }); // No cambiamos isLoading aquí para no afectar la UI
    try {
      // Validar que el monto no sea negativo
      if (deuda.monto < 0) {
        throw new Error("El monto no puede ser negativo");
      }

      // Asegurar que monto sea número
      const deudaParaEnviar = { ...deuda };

      // Verificar y convertir monto a número si es necesario
      if (deudaParaEnviar.monto !== undefined) {
        const montoNumerico =
          typeof deudaParaEnviar.monto === "string"
            ? parseFloat(deudaParaEnviar.monto)
            : Number(deudaParaEnviar.monto);

        deudaParaEnviar.monto = isNaN(montoNumerico) ? 0 : montoNumerico;
      } else {
        deudaParaEnviar.monto = 0; // Valor por defecto si no hay monto
      }

      console.log(
        "Enviando deuda para crear:",
        JSON.stringify(deudaParaEnviar)
      );
      console.log(
        "Tipo de monto a enviar:",
        typeof deudaParaEnviar.monto,
        "valor:",
        deudaParaEnviar.monto
      );

      const response = await api.post<Deuda>("/debts/create", deudaParaEnviar);

      console.log(
        "Respuesta del servidor al crear:",
        JSON.stringify(response.data)
      );

      // Asegurar que el monto en la respuesta sea numérico
      let montoRespuesta = response.data.monto;
      console.log(
        "Monto en respuesta (original):",
        montoRespuesta,
        "tipo:",
        typeof montoRespuesta
      );

      if (typeof montoRespuesta === "string") {
        montoRespuesta = parseFloat(montoRespuesta);
      } else if (montoRespuesta === null || montoRespuesta === undefined) {
        montoRespuesta = 0;
      } else {
        montoRespuesta = Number(montoRespuesta);
      }

      if (isNaN(montoRespuesta)) {
        montoRespuesta = 0;
      }

      console.log(
        "Monto en respuesta (procesado):",
        montoRespuesta,
        "tipo:",
        typeof montoRespuesta
      );

      const deudaCreada = {
        ...response.data,
        monto: montoRespuesta,
      };

      console.log("Deuda creada (procesada):", JSON.stringify(deudaCreada));

      set((state) => ({
        deudas: [...state.deudas, deudaCreada],
      }));
      // No retornamos el dato ya que la interfaz espera Promise<void>
    } catch (error: any) {
      const message =
        error.response?.data?.message || "Error al crear la deuda";
      set({ error: message });
      throw error;
    }
  },

  // Actualizar una deuda existente
  updateDeuda: async (id: number, deuda: Partial<Deuda>) => {
    set({ error: null }); // No cambiamos isLoading aquí para no afectar la UI
    try {
      // Primero, verificar si la deuda existe y si está pagada
      const state = get();
      const deudaExistente = state.deudas.find((d: Deuda) => d.id === id);

      // Si no existe la deuda, lanzar error
      if (!deudaExistente) {
        throw new Error("La deuda no existe");
      }

      // Si la deuda está pagada, no permitir la edición
      if (deudaExistente.estado === "pagada") {
        throw new Error("No se puede editar una deuda que ya está pagada");
      }

      // Validar que el monto no sea negativo
      if (deuda.monto !== undefined && deuda.monto < 0) {
        throw new Error("El monto no puede ser negativo");
      }

      // Crear una copia limpia del objeto para enviar al servidor
      const datosParaEnviar = { ...deuda };

      // Eliminar campos que no deben enviarse
      delete datosParaEnviar.id;
      delete datosParaEnviar.fechaCreacion;

      // Asegurar que monto sea número
      if (datosParaEnviar.monto !== undefined) {
        const montoNumerico =
          typeof datosParaEnviar.monto === "string"
            ? parseFloat(datosParaEnviar.monto)
            : Number(datosParaEnviar.monto);

        datosParaEnviar.monto = isNaN(montoNumerico) ? 0 : montoNumerico;

        console.log(
          "Monto procesado para actualizar:",
          datosParaEnviar.monto,
          "tipo:",
          typeof datosParaEnviar.monto
        );
      }

      // Convertir esDeudaPropia a booleano si es string
      if (typeof datosParaEnviar.esDeudaPropia === "string") {
        datosParaEnviar.esDeudaPropia =
          datosParaEnviar.esDeudaPropia === "true";
      }

      // Validar el formato de fechaVencimiento
      if (datosParaEnviar.fechaVencimiento) {
        try {
          // Verificar si ya está en formato YYYY-MM-DD
          if (
            typeof datosParaEnviar.fechaVencimiento === "string" &&
            !/^\d{4}-\d{2}-\d{2}$/.test(datosParaEnviar.fechaVencimiento)
          ) {
            // Convertir a objeto Date
            const fechaObj = new Date(datosParaEnviar.fechaVencimiento as any);
            if (isNaN(fechaObj.getTime())) {
              throw new Error("La fecha proporcionada no es válida");
            }

            // Convertir a formato YYYY-MM-DD
            const year = fechaObj.getFullYear();
            const month = String(fechaObj.getMonth() + 1).padStart(2, "0");
            const day = String(fechaObj.getDate()).padStart(2, "0");
            datosParaEnviar.fechaVencimiento = `${year}-${month}-${day}`;
          }

          // Última verificación para asegurar formato correcto
          if (
            typeof datosParaEnviar.fechaVencimiento !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(datosParaEnviar.fechaVencimiento)
          ) {
            throw new Error("No se pudo convertir a formato YYYY-MM-DD válido");
          }
        } catch (e) {
          throw new Error(
            "La fecha de vencimiento debe ser una fecha válida en formato YYYY-MM-DD"
          );
        }
      }

      const response = await api.patch<Deuda>(`/debts/${id}`, datosParaEnviar);

      console.log(
        "Respuesta del servidor al actualizar:",
        JSON.stringify(response.data)
      );

      // Asegurar que el monto en la respuesta sea numérico
      let montoRespuesta = response.data.monto;
      console.log(
        "Monto en respuesta (original):",
        montoRespuesta,
        "tipo:",
        typeof montoRespuesta
      );

      if (typeof montoRespuesta === "string") {
        montoRespuesta = parseFloat(montoRespuesta);
      } else if (montoRespuesta === null || montoRespuesta === undefined) {
        montoRespuesta = 0;
      } else {
        montoRespuesta = Number(montoRespuesta);
      }

      if (isNaN(montoRespuesta)) {
        montoRespuesta = 0;
      }

      console.log(
        "Monto en respuesta (procesado):",
        montoRespuesta,
        "tipo:",
        typeof montoRespuesta
      );

      const deudaActualizada = {
        ...response.data,
        monto: montoRespuesta,
      };

      console.log("Deuda actualizada (procesada):", deudaActualizada);
      console.log(
        "Tipo de monto procesado:",
        typeof deudaActualizada.monto,
        "valor:",
        deudaActualizada.monto
      );

      set((state) => ({
        deudas: state.deudas.map((d: Deuda) =>
          d.id === id ? deudaActualizada : d
        ),
      }));
    } catch (error: any) {
      const message =
        error.response?.data?.message || "Error al actualizar la deuda";
      set({ error: message });
      throw error;
    }
  },

  // Eliminar deudas
  deleteDeudas: async (ids: number[]) => {
    set({ isLoading: true, error: null });
    try {
      await Promise.all(ids.map((id) => api.delete(`/debts/${id}`)));
      set((state) => ({
        deudas: state.deudas.filter((d: Deuda) => !ids.includes(d.id)),
        selectedDeudas: state.selectedDeudas.filter((id) => !ids.includes(id)),
        isLoading: false,
      }));
    } catch (error: any) {
      const message =
        error.response?.data?.message || "Error al eliminar las deudas";
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  // Gestionar selección de deudas
  setSelectedDeudas: (ids: (string | number)[]) =>
    set({
      selectedDeudas: ids.map((id) =>
        typeof id === "string" ? parseInt(id, 10) : id
      ),
    }),
}));
