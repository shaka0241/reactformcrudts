import { API_PRODUCTS_URL } from "../data/productFormConfig";
import type { Product, ProductFormValues } from "../types/product.types";

interface ApiResponseWrapper<T> {
  data?: T;
  product?: T;
  products?: T;
  message?: string;
}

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

  return (await response.json()) as T;
};

export const productService = {
  async getAll(): Promise<Product[]> {
    const response = await fetch(API_PRODUCTS_URL);
    const raw = await handleResponse<Product[] | ApiResponseWrapper<Product[]>>(
      response,
    );
    if (Array.isArray(raw)) return raw;
    return raw.data ?? raw.products ?? [];
  },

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
