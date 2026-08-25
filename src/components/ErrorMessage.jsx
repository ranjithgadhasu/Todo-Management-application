export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-red-200 bg-red-50 p-5 text-center">
      <div className="text-3xl" aria-hidden="true">⚠️</div>
      <h3 className="mt-2 text-sm font-semibold text-red-700">Something went wrong</h3>
      <p className="mt-1 text-sm text-red-600">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
        >
          Try again
        </button>
      )}
    </div>
  )
}
