export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
}

export type ProductFormValues = Omit<Product, "_id">;

export interface FeedbackMessage {
  type: "success" | "error";
  text: string;
}

export interface ProductStore {
  products: Product[];
  selectedProduct: Product | null;
  isLoading: boolean;
  isMutating: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  addProduct: (payload: ProductFormValues) => Promise<boolean>;
  updateProduct: (id: string, payload: ProductFormValues) => Promise<boolean>;
  deleteProduct: (id: string) => Promise<boolean>;
  setSelectedProduct: (product: Product | null) => void;
  clearError: () => void;
}
