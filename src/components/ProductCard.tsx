import type { Product } from "../types/product.types";

// Cada tarjeta recibe un producto y comunica las acciones a su componente padre.
interface ProductCardProps {
  product: Product;
  isSelected: boolean;
  isMutating: boolean;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export const ProductCard = ({
  product,
  isSelected,
  isMutating,
  onEdit,
  onDelete,
}: ProductCardProps) => {
  // Las clases condicionales resaltan la tarjeta seleccionada para edición.
  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-sm transition ${
        isSelected
          ? "border-indigo-500 ring-2 ring-indigo-100"
          : "border-slate-200 hover:shadow-md"
      }`}
    >
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-slate-900 leading-snug">
            {product.name}
          </h3>
          <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
            {product.category || "General"}
          </span>
        </div>

        <p className="text-sm text-slate-600 line-clamp-3">
          {product.description}
        </p>
      </div>

      {/* toFixed muestra dos decimales; ?? usa 0 solo si stock es null o undefined. */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        <div>
          <p className="text-lg font-extrabold text-slate-900">
            {Number(product.price).toFixed(2)} €
          </p>
          <p className="text-xs text-slate-500">
            Stock: {product.stock ?? 0} uds.
          </p>
        </div>

        {/* Las funciones de flecha pasan este producto al pulsar, no al renderizar. */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={isMutating}
            onClick={() => onEdit(product)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition disabled:opacity-50 cursor-pointer"
          >
            Editar
          </button>
          <button
            type="button"
            disabled={isMutating}
            onClick={() => onDelete(product)}
            className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition disabled:opacity-50 cursor-pointer"
          >
            Eliminar
          </button>
        </div>
      </div>
    </article>
  );
};
