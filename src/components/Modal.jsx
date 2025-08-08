export default function Modal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md sm:max-w-lg bg-slate-800 border border-slate-600 rounded-xl p-4 shadow-xl mx-3"
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <header className="text-lg font-semibold text-white mb-3">
            {title}
          </header>
        )}
        <div>{children}</div>
      </div>
    </div>
  );
}
