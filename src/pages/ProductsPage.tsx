import { ProductForm } from "../components/ProductForm";
import { ProductList } from "../components/ProductList";
import { StatusAlert } from "../components/StatusAlert";
import { useProductsManager } from "../hooks/useProductsManager";

export const ProductsPage = () => {
  // El hook reúne el estado y las acciones que se repartirán entre los componentes.
  const {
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
    dismissFeedback,
  } = useProductsManager();

  // className contiene utilidades de Tailwind para diseño, colores y espaciado.
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              ProductHub CRUD
            </h1>
            <p className="text-xs text-slate-500">
              React + Zustand + Formik + TypeScript • Clean Code
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            Total: {products.length} productos
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
        {/* Renderizado condicional: cada alerta aparece solo cuando hay un mensaje. */}
        {error && (
          <StatusAlert
            type="error"
            message={error}
            onRetry={handleRetry}
            onClose={clearError}
          />
        )}

        {feedback && (
          <StatusAlert
            type={feedback.type}
            message={feedback.text}
            onClose={dismissFeedback}
          />
        )}

        {/* En pantallas grandes el formulario y la lista comparten una cuadrícula;
            en pantallas pequeñas se muestran uno debajo del otro. */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <section
            ref={formContainerRef}
            className="lg:col-span-4 lg:sticky lg:top-6"
          >
            <ProductForm
              selectedProduct={selectedProduct}
              isMutating={isMutating}
              onSubmitProduct={handleSaveProduct}
              onCancelEdit={handleCancelEdit}
            />
          </section>

          {/* El id seleccionado permite resaltar la tarjeta que se está editando. */}
          <section className="lg:col-span-8">
            <ProductList
              products={products}
              selectedProductId={selectedProduct?._id ?? null}
              isLoading={isLoading}
              isMutating={isMutating}
              onEdit={handleEditProduct}
              onDelete={handleDeleteProduct}
            />
          </section>
        </div>
      </main>
    </div>
  );
};
