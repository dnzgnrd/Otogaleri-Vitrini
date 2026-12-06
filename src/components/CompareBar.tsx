interface CompareBarProps {
  count: number
  onCompare: () => void
  onClear: () => void
}

export function CompareBar({ count, onCompare, onClear }: CompareBarProps) {
  return (
    <div className={`bar-cmp ${count > 0 ? 'show' : ''}`} role="status">
      <span>
        {count} araç seçildi
        {count < 2 ? ' · bir tane daha seç' : ''}
      </span>
      <button type="button" className="btn sm" disabled={count < 2} onClick={onCompare}>
        Karşılaştır
      </button>
      <button
        type="button"
        className="btn ghost sm"
        style={{ color: '#fff', borderColor: '#3A5578' }}
        onClick={onClear}
      >
        Temizle
      </button>
    </div>
  )
}
