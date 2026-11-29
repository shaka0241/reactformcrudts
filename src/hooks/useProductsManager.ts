import { useEffect, useRef, useState } from "react";
import { useProductStore } from "../store/useProductStore";
import type {
  FeedbackMessage,
  Product,
  ProductFormValues,
} from "../types/product.types";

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

  const [feedback, setFeedback] = useState<FeedbackMessage | null>(null);
  const formContainerRef = useRef<HTMLDivElement | null>(null);

  // Efecto 1: Cargar el catálogo al montar la vista
  useEffect(() => {
    void fetchProducts();
  }, [fetchProducts]);

  // Efecto 2: Scroll suave al formulario cuando el usuario pulsa "Editar"
  useEffect(() => {
    if (selectedProduct && formContainerRef.current) {
      formContainerRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [selectedProduct]);

  // Efecto 3: Auto-ocultar notificaciones de éxito tras 4 segundos (con cleanup)
  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 4000);
    return () => window.clearTimeout(timer);
  }, [feedback]);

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

  const handleEditProduct = (product: Product) => {
    setFeedback(null);
    setSelectedProduct(product);
  };

  const handleCancelEdit = () => {
    setSelectedProduct(null);
  };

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

  const handleRetry = () => {
    clearError();
    void fetchProducts();
  };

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
