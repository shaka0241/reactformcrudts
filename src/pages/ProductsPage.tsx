import { ProductForm } from "../components/ProductForm";
import { ProductList } from "../components/ProductList";
import { StatusAlert } from "../components/StatusAlert";
import { useProductsManager } from "../hooks/useProductsManager";

export const ProductsPage = () => {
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
