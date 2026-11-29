// Las funciones opcionales permiten reutilizar la alerta con o sin acciones.
interface StatusAlertProps {
  type: "error" | "success";
  message: string;
  onRetry?: () => void;
  onClose?: () => void;
}

export const StatusAlert = ({
  type,
  message,
  onRetry,
  onClose,
}: StatusAlertProps) => {
  const isError = type === "error";

  // El tipo determina los colores; role="alert" anuncia el mensaje al lector de pantalla.
  return (
    <div
      role="alert"
      className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${
        isError
          ? "border-rose-200 bg-rose-50 text-rose-800"
          : "border-emerald-200 bg-emerald-50 text-emerald-800"
      }`}
    >
      <p className="font-medium">{message}</p>

      <div className="flex items-center gap-2">
        {/* && muestra el botón solo si hay error y se proporcionó la acción. */}
        {isError && onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 transition cursor-pointer"
          >
            Reintentar
          </button>
        )}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-xs font-semibold opacity-70 hover:opacity-100 cursor-pointer"
            aria-label="Cerrar alerta"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};
