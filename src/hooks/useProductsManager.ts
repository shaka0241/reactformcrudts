import { useEffect, useRef, useState } from "react";
import { useProductStore } from "../store/useProductStore";
import type {
  FeedbackMessage,
  Product,
  ProductFormValues,
} from "../types/product.types";

// Este hook conecta el estado global con las acciones y efectos de la página.
export const useProductsManager = () => {
  const {
    products,
    selectedProduct,
    isLoading,
    isMutating,
    error,
    fetchProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    setSelectedProduct,
    clearError,
  } = useProductStore();

  // El mensaje es estado local; la referencia permite acceder al contenedor del formulario.
  const [feedback, setFeedback] = useState<FeedbackMessage | null>(null);
  const formContainerRef = useRef<HTMLDivElement | null>(null);

  // Al montar la vista, solicitamos el catálogo. void indica que aquí no esperamos
  // el resultado: el store se encarga de actualizar el estado y gestionar errores.
  useEffect(() => {
    void fetchProducts();
  }, [fetchProducts]);

  // Cuando cambia el producto seleccionado, desplazamos la página al formulario.
  useEffect(() => {
    if (selectedProduct && formContainerRef.current) {
      formContainerRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [selectedProduct]);

  // Ocultamos el aviso después de cuatro segundos. La limpieza cancela el
  // temporizador anterior si cambia el mensaje o se desmonta el componente.
  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 4000);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  // El mismo formulario crea o actualiza según exista un producto seleccionado.
  // El booleano permite al formulario decidir si debe limpiar sus campos.
  const handleSaveProduct = async (
    values: ProductFormValues,
  ): Promise<boolean> => {
    setFeedback(null);

    if (selectedProduct) {
      const updated = await updateProduct(selectedProduct._id, values);
      if (updated) {
        setFeedback({
          type: "success",
          text: `Producto "${values.name}" actualizado correctamente.`,
        });
      }
      return updated;
    }

    const created = await addProduct(values);
    if (created) {
      setFeedback({
        type: "success",
        text: `Producto "${values.name}" creado correctamente.`,
      });
    }
    return created;
  };

  // Seleccionar un producto activa la edición; cancelar vuelve al modo creación.
  const handleEditProduct = (product: Product) => {
    setFeedback(null);
    setSelectedProduct(product);
  };

  const handleCancelEdit = () => {
    setSelectedProduct(null);
  };

  // Pedimos confirmación antes de realizar una operación destructiva.
  const handleDeleteProduct = async (product: Product) => {
    const confirmed = window.confirm(
      `¿Seguro que deseas eliminar "${product.name}"?`,
    );
    if (!confirmed) return;

    const deleted = await deleteProduct(product._id);
    if (deleted) {
      setFeedback({
        type: "success",
        text: `Producto "${product.name}" eliminado.`,
      });
    }
  };

  // Reintentar vuelve a cargar el catálogo después de limpiar el error.
  const handleRetry = () => {
    clearError();
    void fetchProducts();
  };

  // La página recibe los datos y manejadores sin necesitar conocer sus detalles.
  return {
    products,
    selectedProduct,
    isLoading,
    isMutating,
    error,
    feedback,
    formContainerRef,
    handleSaveProduct,
    handleEditProduct,
    handleCancelEdit,
    handleDeleteProduct,
    handleRetry,
    clearError,
    dismissFeedback: () => setFeedback(null),
  };
};
