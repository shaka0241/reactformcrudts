import { useEffect, useRef } from "react";
import { useFormik } from "formik";
import {
  INITIAL_PRODUCT_VALUES,
  PRODUCT_CATEGORIES,
  productValidationSchema,
} from "../data/productFormConfig";
import type { Product, ProductFormValues } from "../types/product.types";

interface ProductFormProps {
  selectedProduct: Product | null;
  isMutating: boolean;
  onSubmitProduct: (values: ProductFormValues) => Promise<boolean>;
  onCancelEdit: () => void;
}

export const ProductForm = ({
  selectedProduct,
  isMutating,
  onSubmitProduct,
  onCancelEdit,
}: ProductFormProps) => {
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const isEditing = Boolean(selectedProduct);

  const formik = useFormik<ProductFormValues>({
    initialValues: selectedProduct
      ? {
          name: selectedProduct.name,
          description: selectedProduct.description,
          price: selectedProduct.price,
          category: selectedProduct.category || PRODUCT_CATEGORIES[0],
          stock: selectedProduct.stock,
        }
      : INITIAL_PRODUCT_VALUES,
    enableReinitialize: true,
    validationSchema: productValidationSchema,
    onSubmit: async (values, helpers) => {
      const normalizedValues: ProductFormValues = {
        ...values,
        price: Number(values.price),
        stock: Number(values.stock),
      };

      const success = await onSubmitProduct(normalizedValues);
      if (success) {
        helpers.resetForm({ values: INITIAL_PRODUCT_VALUES });
      }
    },
  });

  // Efecto para enfocar el input principal al entrar en modo edición
  useEffect(() => {
    if (selectedProduct) {
      nameInputRef.current?.focus();
    }
  }, [selectedProduct]);

  const inputClass = (field: keyof ProductFormValues) => {
    const hasError = formik.touched[field] && Boolean(formik.errors[field]);
    return `w-full rounded-lg border px-3 py-2 text-sm outline-none transition ${
      hasError
        ? "border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
        : "border-slate-300 bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
    }`;
  };

  return (
    <form
      onSubmit={formik.handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            {isEditing ? "Editar producto" : "Nuevo producto"}
          </h2>
          <p className="text-xs text-slate-500">
            {isEditing
              ? `Editando ID: ${selectedProduct?._id}`
              : "Completa los campos para agregarlo al catálogo."}
          </p>
        </div>

        {isEditing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 underline cursor-pointer"
          >
            Cancelar edición
          </button>
        )}
      </div>

      {/* Nombre */}
      <div>
        <label
          htmlFor="name"
          className="block text-xs font-semibold text-slate-700 mb-1"
        >
          Nombre del producto
        </label>
        <input
          ref={nameInputRef}
          id="name"
          name="name"
          type="text"
          placeholder="Ej. Teclado Mecánico RGB"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className={inputClass("name")}
        />
        {formik.touched.name && formik.errors.name && (
          <p className="mt-1 text-xs text-rose-600">{formik.errors.name}</p>
        )}
      </div>

      {/* Precio y Stock */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="price"
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            Precio (€)
          </label>
          <input
            id="price"
            name="price"
            type="number"
            step="0.01"
            value={formik.values.price}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={inputClass("price")}
          />
          {formik.touched.price && formik.errors.price && (
            <p className="mt-1 text-xs text-rose-600">{formik.errors.price}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="stock"
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            Stock
          </label>
          <input
            id="stock"
            name="stock"
            type="number"
            value={formik.values.stock}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={inputClass("stock")}
          />
          {formik.touched.stock && formik.errors.stock && (
            <p className="mt-1 text-xs text-rose-600">{formik.errors.stock}</p>
          )}
        </div>
      </div>

      {/* Categoría */}
      <div>
        <label
          htmlFor="category"
          className="block text-xs font-semibold text-slate-700 mb-1"
        >
          Categoría
        </label>
        <select
          id="category"
          name="category"
          value={formik.values.category}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className={inputClass("category")}
        >
          {PRODUCT_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        {formik.touched.category && formik.errors.category && (
          <p className="mt-1 text-xs text-rose-600">{formik.errors.category}</p>
        )}
      </div>

      {/* Descripción */}
      <div>
        <label
          htmlFor="description"
          className="block text-xs font-semibold text-slate-700 mb-1"
        >
          Descripción
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          placeholder="Describe brevemente las características del producto..."
          value={formik.values.description}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className={inputClass("description")}
        />
        {formik.touched.description && formik.errors.description && (
          <p className="mt-1 text-xs text-rose-600">
            {formik.errors.description}
          </p>
        )}
      </div>

      {/* Botón Submit */}
      <button
        type="submit"
        disabled={formik.isSubmitting || isMutating}
        className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
      >
        {formik.isSubmitting || isMutating
          ? isEditing
            ? "Actualizando..."
            : "Guardando..."
          : isEditing
            ? "Guardar cambios"
            : "Crear producto"}
      </button>
    </form>
  );
};
