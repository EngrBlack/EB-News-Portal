function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = "Delete",
  confirmVariant = "destructive",
}) {
  if (!isOpen) return null;

  const buttonClass =
    confirmVariant === "destructive" ? "btn-destructive" : "btn-primary";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-card rounded-lg shadow-xl animate-fade-in p-6">
        <h3 className="text-lg font-semibold font-serif mb-2">{title}</h3>
        <p className="text-muted-foreground mb-6">{message}</p>
        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="btn-secondary">
            Cancel
          </button>
          <button onClick={onConfirm} className={buttonClass}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
export default ConfirmDialog;
