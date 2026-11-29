// Describe la forma de un producto recibido de la API. _id lo identifica.
export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
}

// Al crear o editar se envían los datos del producto sin incluir su identificador.
// Omit construye un nuevo tipo a partir de Product excluyendo la propiedad indicada.
export type ProductFormValues = Omit<Product, "_id">;

// El tipo literal limita las variantes posibles del mensaje mostrado en pantalla.
export interface FeedbackMessage {
  type: "success" | "error";
  text: string;
}

// Contrato del estado compartido de Zustand: datos, indicadores y acciones.
// Las operaciones de escritura devuelven una promesa con true si tuvieron éxito.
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
