export default function Button({ variant, children, onClick }) {
  return (
    <button
      className={`btn${variant === 'secondary' ? ' btn--secondary' : ''}`}
      onClick={onClick}
    >
      {children}
    </button>
  )
}