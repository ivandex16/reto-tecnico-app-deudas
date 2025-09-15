import { useState, useEffect, useCallback } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardActions,
  CircularProgress,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Fab,
} from "@mui/material";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { es } from "date-fns/locale";
import SaveIcon from "@mui/icons-material/Save";
import type { Deuda } from "../interfaces";

interface DeudaFormProps {
  initialData?: Partial<Deuda>;
  onSubmit: (deuda: Partial<Deuda>) => Promise<void>;
  onCancel: () => void;
  isLoading: boolean;
  title: string;
}

export const DeudaForm = ({
  initialData = {},
  onSubmit,
  onCancel,
  isLoading,
  title,
}: DeudaFormProps) => {
  const [deuda, setDeuda] = useState<Partial<Deuda>>(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [inputValues, setInputValues] = useState<Record<string, string>>({
    concepto: initialData.concepto || "",
    monto: initialData.monto !== undefined ? String(initialData.monto) : "",
    nombreContraparte: initialData.nombreContraparte || "",
    notas: initialData.notas || "",
  });

  // Actualizar deuda si initialData cambia
  useEffect(() => {
    setDeuda(initialData);
    setInputValues({
      concepto: initialData.concepto || "",
      monto: initialData.monto !== undefined ? String(initialData.monto) : "",
      nombreContraparte: initialData.nombreContraparte || "",
      notas: initialData.notas || "",
    });
  }, [initialData]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;

      // Actualizar el valor del input inmediatamente para una respuesta rápida
      setInputValues((prev) => ({
        ...prev,
        [name]: value,
      }));

      // Utilizamos un timer para debounce en las validaciones más costosas
      if (name === "monto") {
        // Si el valor está vacío, permitir el borrado
        if (value === "") {
          setDeuda((prev) => ({
            ...prev,
            [name]: undefined,
          }));
          return;
        }

        // Validar que el valor sea numérico
        if (isNaN(Number(value))) {
          setErrors((prev) => ({
            ...prev,
            monto: "El valor debe ser numérico",
          }));
          return;
        }

        // Convertir a número para el campo monto
        const montoNumerico = parseFloat(value);

        // Validación en tiempo real
        let errorMessage = "";
        if (montoNumerico < 0) {
          errorMessage = "El monto no puede ser negativo";
        } else if (montoNumerico === 0) {
          errorMessage = "El monto debe ser mayor a 0";
        }

        // Actualizar errores
        if (errorMessage) {
          setErrors((prev) => ({
            ...prev,
            monto: errorMessage,
          }));
        } else {
          // Eliminar el error si ya no hay problema
          setErrors((prev) => {
            const newErrors = { ...prev };
            delete newErrors.monto;
            return newErrors;
          });
        }

        // Actualizar el estado siempre, pero marcar el error si es necesario
        setDeuda((prev) => ({
          ...prev,
          [name]: montoNumerico,
        }));
      } else {
        // Para otros campos, eliminar errores si es necesario
        if (name === "concepto" && value.trim() !== "") {
          setErrors((prev) => {
            const newErrors = { ...prev };
            delete newErrors.concepto;
            return newErrors;
          });
        }

        // Actualizar el estado deuda después de un pequeño delay para campos menos críticos
        setTimeout(() => {
          setDeuda((prev) => ({
            ...prev,
            [name]: value,
          }));
        }, 0);
      }
    },
    []
  );

  const handleDateChange = useCallback(
    (date: Date | null, fieldName: string) => {
      if (date && !isNaN(date.getTime())) {
        try {
          // Formatear la fecha como YYYY-MM-DD (sin hora)
          const year = date.getFullYear();
          const month = String(date.getMonth() + 1).padStart(2, "0");
          const day = String(date.getDate()).padStart(2, "0");
          const formattedDate = `${year}-${month}-${day}`;

          setDeuda((prev) => ({
            ...prev,
            [fieldName]: formattedDate,
          }));
        } catch (error) {
          // Error silencioso
        }
      } else {
        setDeuda((prev) => ({
          ...prev,
          [fieldName]: null,
        }));
      }
    },
    []
  );

  const handleSelectChange = useCallback((e: any) => {
    const { name, value } = e.target;

    // Eliminar errores si hay valor
    if (value) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }

    setDeuda((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();

      // Sincronizar los valores de los inputs con el estado deuda
      const updatedDeuda = {
        ...deuda,
        concepto: inputValues.concepto,
        monto: inputValues.monto ? parseFloat(inputValues.monto) : undefined,
        nombreContraparte: inputValues.nombreContraparte,
        notas: inputValues.notas,
      };

      // Validación final antes de enviar
      let hasErrors = false;
      const newErrors: Record<string, string> = {};

      // Validar concepto
      if (!updatedDeuda.concepto) {
        newErrors.concepto = "El concepto es requerido";
        hasErrors = true;
      }

      // Validar monto
      if (updatedDeuda.monto === undefined || updatedDeuda.monto === null) {
        newErrors.monto = "El monto es requerido";
        hasErrors = true;
      } else if (updatedDeuda.monto < 0) {
        newErrors.monto = "El monto no puede ser negativo";
        hasErrors = true;
      } else if (updatedDeuda.monto === 0) {
        newErrors.monto = "El monto debe ser mayor a 0";
        hasErrors = true;
      }

      // Validar estado
      if (!updatedDeuda.estado) {
        newErrors.estado = "El estado es requerido";
        hasErrors = true;
      }

      // Validar tipo de deuda
      if (updatedDeuda.esDeudaPropia === undefined) {
        newErrors.esDeudaPropia = "El tipo de deuda es requerido";
        hasErrors = true;
      }

      // Validar nombre contraparte
      if (!updatedDeuda.nombreContraparte) {
        newErrors.nombreContraparte =
          "El nombre de la contraparte es requerido";
        hasErrors = true;
      }

      // Fecha de vencimiento es opcional, no necesita validación

      // Si hay errores, actualizar el estado y detener el envío
      if (hasErrors) {
        setErrors(newErrors);
        return;
      }

      // Si no hay errores, continuar con el envío
      onSubmit(updatedDeuda);
    },
    [deuda, inputValues, onSubmit]
  );

  return (
    <>
      <Card
        sx={{
          display: "flex",
          flexDirection: "column",
          maxHeight: { xs: "100%", sm: "calc(100vh - 120px)" },
          width: "100%",
          overflow: "hidden",
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", height: "100%" }}
        >
          <CardContent
            sx={{ 
              flexGrow: 1, 
              overflow: "auto", 
              p: { xs: 2, sm: 3 },
              maxHeight: { xs: "calc(100vh - 150px)", sm: "auto" }
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  flexWrap: "wrap",
                  gap: 3,
                }}
              >
                <Box
                  sx={{
                    flexGrow: 1,
                    width: { xs: "100%", sm: "45%" },
                    minWidth: { xs: "100%", sm: "250px" },
                  }}
                >
                  <TextField
                    fullWidth
                    label="Concepto *"
                    name="concepto"
                    value={inputValues.concepto}
                    onChange={handleChange}
                    error={Boolean(errors.concepto)}
                    helperText={errors.concepto || ""}
                  />
                </Box>

                <Box
                  sx={{
                    width: { xs: "100%", sm: "45%" },
                    minWidth: { xs: "100%", sm: "250px" },
                  }}
                >
                  <TextField
                    fullWidth
                    label="Monto *"
                    name="monto"
                    type="number"
                    inputProps={{
                      step: "0.01",
                      min: "0",
                    }}
                    value={inputValues.monto}
                    onChange={handleChange}
                    error={Boolean(errors.monto)}
                    helperText={errors.monto || ""}
                    color={
                      deuda.monto !== undefined && deuda.monto > 0
                        ? "success"
                        : undefined
                    }
                    sx={{
                      "& .MuiInputBase-input": {
                        color: errors.monto
                          ? "error.main"
                          : deuda.monto !== undefined && deuda.monto > 0
                          ? "success.main"
                          : "inherit",
                      },
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    width: { xs: "100%", sm: "45%" },
                    minWidth: { xs: "100%", sm: "250px" },
                  }}
                >
                  <FormControl fullWidth error={Boolean(errors.estado)}>
                    <InputLabel id="estado-label">Estado *</InputLabel>
                    <Select
                      labelId="estado-label"
                      name="estado"
                      value={deuda.estado || ""}
                      onChange={handleSelectChange}
                    >
                      <MenuItem value="pendiente">Pendiente</MenuItem>
                      <MenuItem value="pagada">Pagada</MenuItem>
                      <MenuItem value="vencida">Vencida</MenuItem>
                    </Select>
                    <Box
                      sx={{
                        color: errors.estado ? "error.main" : "text.secondary",
                        fontSize: "0.75rem",
                        mt: 0.5,
                        ml: 1.5,
                      }}
                    >
                      {errors.estado || ""}
                    </Box>
                  </FormControl>
                </Box>

                <Box sx={{ flexGrow: 1, minWidth: "250px", flex: "1 1 45%" }}>
                  <FormControl fullWidth error={Boolean(errors.esDeudaPropia)}>
                    <InputLabel id="esDeudaPropia-label">
                      Tipo de Deuda *
                    </InputLabel>
                    <Select
                      labelId="esDeudaPropia-label"
                      name="esDeudaPropia"
                      value={
                        deuda.esDeudaPropia === true
                          ? "true"
                          : deuda.esDeudaPropia === false
                          ? "false"
                          : ""
                      }
                      onChange={handleSelectChange}
                    >
                      <MenuItem value="true">Propia</MenuItem>
                      <MenuItem value="false">Ajena</MenuItem>
                    </Select>
                    <Box
                      sx={{
                        color: errors.esDeudaPropia
                          ? "error.main"
                          : "text.secondary",
                        fontSize: "0.75rem",
                        mt: 0.5,
                        ml: 1.5,
                      }}
                    >
                      {errors.esDeudaPropia || ""}
                    </Box>
                  </FormControl>
                </Box>

                <Box sx={{ flexGrow: 1, minWidth: "250px", flex: "1 1 45%" }}>
                  <LocalizationProvider
                    dateAdapter={AdapterDateFns}
                    adapterLocale={es}
                  >
                    <DatePicker
                      label="Fecha de Vencimiento"
                      value={
                        deuda.fechaVencimiento
                          ? new Date(deuda.fechaVencimiento)
                          : null
                      }
                      onChange={(newValue) =>
                        handleDateChange(newValue, "fechaVencimiento")
                      }
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          error: Boolean(
                            deuda.fechaVencimiento &&
                              isNaN(
                                new Date(
                                  deuda.fechaVencimiento as string
                                ).getTime()
                              )
                          ),
                          helperText:
                            deuda.fechaVencimiento &&
                            isNaN(
                              new Date(
                                deuda.fechaVencimiento as string
                              ).getTime()
                            )
                              ? "Fecha inválida"
                              : "Opcional",
                        },
                      }}
                      format="yyyy-MM-dd"
                    />
                  </LocalizationProvider>
                </Box>
              </Box>

              <Box sx={{ width: "100%", mb: 2 }}>
                <TextField
                  fullWidth
                  label="Nombre Contraparte *"
                  name="nombreContraparte"
                  value={inputValues.nombreContraparte}
                  onChange={handleChange}
                  helperText="Nombre de la persona relacionada con la deuda"
                  error={Boolean(errors.nombreContraparte)}
                />
              </Box>

              <Box sx={{ 
                width: "100%", 
                mb: 2,
                position: "relative",
                display: "flex",
                flexDirection: "column",
                minHeight: { xs: "120px", sm: "auto" }
              }}>
                <TextField
                  fullWidth
                  label="Notas"
                  name="notas"
                  multiline
                  rows={4}
                  value={inputValues.notas}
                  onChange={handleChange}
                  helperText="Opcional: Añada notas adicionales sobre esta deuda"
                  sx={{
                    flexGrow: 1,
                    "& .MuiInputBase-root": {
                      height: { xs: "100px", sm: "auto" },
                      maxHeight: { xs: "100px", sm: "none" }
                    }
                  }}
                />
              </Box>
            </Box>
          </CardContent>

          <CardActions
            sx={{
              justifyContent: "flex-end",
              p: { xs: 2, sm: 3 },
              gap: 2,
              position: "sticky",
              bottom: 0,
              backgroundColor: "background.paper",
              borderTop: 1,
              borderColor: "divider",
              zIndex: 10,
              mt: 2
            }}
          >
            <Button
              variant="outlined"
              color="secondary"
              onClick={onCancel}
              size="large"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={isLoading}
              size="large"
              startIcon={
                isLoading ? <CircularProgress size={20} /> : <SaveIcon />
              }
            >
              {isLoading
                ? "Guardando..."
                : title === "Crear Deuda"
                ? "Crear"
                : "Guardar Cambios"}
            </Button>
          </CardActions>
        </form>
      </Card>

      {/* Botón flotante para guardar (solo en dispositivos móviles) */}
      <Fab
        color="primary"
        sx={{
          position: "fixed",
          bottom: 20,
          right: 20,
          display: { xs: "flex", md: "none" }, // Solo visible en dispositivos móviles
        }}
        onClick={(e) => {
          e.preventDefault();
          onSubmit(deuda);
        }}
        disabled={isLoading}
      >
        {isLoading ? <CircularProgress size={24} /> : <SaveIcon />}
      </Fab>
    </>
  );
};
