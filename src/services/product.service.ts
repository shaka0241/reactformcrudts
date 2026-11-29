import { API_PRODUCTS_URL } from "../data/productFormConfig";
import type { Product, ProductFormValues } from "../types/product.types";

// Algunas respuestas envuelven el resultado en data, product o products.
// El genérico T permite reutilizar la misma estructura para uno o varios productos.
interface ApiResponseWrapper<T> {
  data?: T;
  product?: T;
  products?: T;
  message?: string;
}

// fetch no rechaza automáticamente los códigos HTTP de error. Esta función
// los convierte en excepciones y, si puede, usa el mensaje enviado por la API.
const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    let serverMessage = `Error HTTP ${response.status}: No se pudo completar la operación.`;
    try {
      const errorData = (await response.json()) as {
        message?: string;
        error?: string;
      };
      if (errorData.message || errorData.error) {
        serverMessage = errorData.message ?? errorData.error ?? serverMessage;
      }
    } catch {
      // Si el servidor no devuelve JSON en el error, mantenemos el mensaje por defecto
    }
    throw new Error(serverMessage);
  }

  // La aserción indica a TypeScript el formato esperado; no valida el JSON en ejecución.
  return (await response.json()) as T;
};

// Capa de acceso a la API: cada método representa una operación del CRUD.
export const productService = {
  // GET: acepta tanto una lista directa como una respuesta envuelta.
  async getAll(): Promise<Product[]> {
    const response = await fetch(API_PRODUCTS_URL);
    const raw = await handleResponse<Product[] | ApiResponseWrapper<Product[]>>(
      response,
    );
    if (Array.isArray(raw)) return raw;
    return raw.data ?? raw.products ?? [];
  },

  // POST: convierte los datos del formulario a JSON y devuelve el producto creado.
  async create(payload: ProductFormValues): Promise<Product> {
    const response = await fetch(API_PRODUCTS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const raw = await handleResponse<Product | ApiResponseWrapper<Product>>(
      response,
    );
    if ("_id" in raw) return raw;
    return (raw.data ?? raw.product) as Product;
  },

  // PUT: envía los nuevos datos a la URL del producto identificado por id.
  async update(id: string, payload: ProductFormValues): Promise<Product> {
    const response = await fetch(`${API_PRODUCTS_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const raw = await handleResponse<Product | ApiResponseWrapper<Product>>(
      response,
    );
    if ("_id" in raw) return raw;
    return (raw.data ?? raw.product) as Product;
  },

  // DELETE: solo comprueba el estado HTTP, sin esperar un cuerpo de respuesta.
  async remove(id: string): Promise<void> {
    const response = await fetch(`${API_PRODUCTS_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(
        `No se pudo eliminar el producto (Error ${response.status}).`,
      );
    }
  },
};
