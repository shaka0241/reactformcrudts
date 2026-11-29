// El signo ? indica que el mensaje es opcional; se usa uno por defecto.
interface LoadingSpinnerProps {
  message?: string;
}

export const LoadingSpinner = ({
  message = "Cargando productos...",
}: LoadingSpinnerProps) => {
  // role y aria-live permiten anunciar el estado a lectores de pantalla.
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center py-16 gap-3 text-slate-500"
    >
      <div className="h-10 w-10 rounded-full border-4 border-slate-200 border-t-indigo-600 animate-spin" />
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
};
