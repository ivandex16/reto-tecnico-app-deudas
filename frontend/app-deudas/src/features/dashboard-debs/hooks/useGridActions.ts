import { useNavigate } from "react-router-dom";
import { useDebsStore } from "../store/useDebsStore";
import { PATHS } from "../../../routes/paths";

interface GridActionsProps {
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  onAdd: () => void;
}

export const useGridActions = (): GridActionsProps => {
  const navigate = useNavigate();
  const { deleteDeudas } = useDebsStore();

  const handleEdit = (id: number) => {
    console.log("Navegando a editar deuda con ID:", id);
    navigate(`${PATHS.DASHBOARD_EDITAR_DEUDA.replace(":id", id.toString())}`);
  };

  const handleDelete = async (id: number) => {
    console.log("Eliminar deuda con ID:", id);

    // Confirmar antes de eliminar
    if (window.confirm("¿Estás seguro de que deseas eliminar esta deuda?")) {
      try {
        await deleteDeudas([id]);
        // No es necesario recargar ya que el store actualiza el estado
      } catch (error) {
        console.error("Error al eliminar deuda:", error);
      }
    }
  };

  const handleAdd = () => {
    console.log("Navegando a crear nueva deuda");
    navigate(PATHS.DASHBOARD_CREAR_DEUDA);
  };

  return {
    onEdit: handleEdit,
    onDelete: handleDelete,
    onAdd: handleAdd,
  };
};
