import { useNavigate } from 'react-router-dom'

export function BackButton({ fallback = '/' }: { fallback?: string }) {
  const navigate = useNavigate()
  return (
    <button
      type="button"
      className="btn ghost mb-4 min-h-11"
      onClick={() => {
        if (window.history.length > 1) navigate(-1)
        else navigate(fallback)
      }}
    >
      ← Geri
    </button>
  )
}
