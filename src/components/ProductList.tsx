import { LoadingSpinner } from "./LoadingSpinner";
import { ProductCard } from "./ProductCard";
import type { Product } from "../types/product.types";

// La lista recibe los datos y los manejadores desde la página.
interface ProductListProps {
  products: Product[];
  selectedProductId: string | null;
  isLoading: boolean;
  isMutating: boolean;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export const ProductList = ({
  products,
  selectedProductId,
  isLoading,
  isMutating,
  onEdit,
  onDelete,
}: ProductListProps) => {
  // Los retornos anticipados evitan mostrar la lista mientras carga o está vacía.
  if (isLoading) {
    return <LoadingSpinner message="Consultando catálogo de productos..." />;
  }

  if (products.length === 0) {
    // map transforma cada producto en una tarjeta; key permite a React identificarla
    // entre renderizados aunque cambie la posición de los elementos.
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <p className="text-base font-semibold text-slate-700">
          No hay productos registrados
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Usa el formulario para añadir el primer producto a la API.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {products.map((product) => (
        <ProductCard
          key={product._id}
          product={product}
          isSelected={product._id === selectedProductId}
          isMutating={isMutating}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
