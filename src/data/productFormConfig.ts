import * as Yup from "yup";
import type { ProductFormValues } from "../types/product.types";

// Vite expone al código del navegador las variables de entorno con prefijo VITE_.
export const API_PRODUCTS_URL = import.meta.env.VITE_PRODUCTS_URL;

// as const conserva los valores literales y evita modificar esta lista.
export const PRODUCT_CATEGORIES = [
  "hardware",
  "perifericos",
  "software",
  "accesorios",
] as const;

// Valores que usa el formulario al crear un producto o reiniciarse.
export const INITIAL_PRODUCT_VALUES: ProductFormValues = {
  name: "",
  description: "",
  price: 0,
  category: PRODUCT_CATEGORIES[0],
  stock: 1,
};

// Yup reúne las reglas y mensajes de error que Formik aplicará al formulario.
// trim elimina espacios en los extremos durante la validación; price debe ser
// positivo y stock debe ser un entero no negativo.
export const productValidationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(80, "Máximo 80 caracteres")
    .required("El nombre es obligatorio"),
  description: Yup.string()
    .trim()
    .min(10, "La descripción debe tener al menos 10 caracteres")
    .max(300, "Máximo 300 caracteres")
    .required("La descripción es obligatoria"),
  price: Yup.number()
    .typeError("Introduce un precio numérico válido")
    .positive("El precio debe ser mayor a 0")
    .required("El precio es obligatorio"),
  category: Yup.string().trim().required("Selecciona una categoría"),
  stock: Yup.number()
    .typeError("Introduce una cantidad numérica válida")
    .integer("El stock debe ser un número entero")
    .min(0, "El stock no puede ser negativo")
    .required("El stock es obligatorio"),
});
