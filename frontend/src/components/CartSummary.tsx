import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

type CartSummaryProps = {
  /** Extra class names for the wrapping card */
  className?: string
}

export default function CartSummary({ className = '' }: CartSummaryProps) {
  const { items, cartTotal, lineSubtotal, unitCount } = useCart()

  return (
    <div className={`card shadow-sm ${className}`.trim()}>
      <div className="card-header fw-semibold">Cart summary</div>
      <div className="card-body">
        {items.length === 0 ? (
          <p className="text-muted small mb-0">Your cart is empty.</p>
        ) : (
          <div className="mb-3">
            {items.map((line) => (
              <div
                key={line.bookId}
                className="d-flex justify-content-between align-items-start border-bottom py-2"
              >
                <div className="me-2">
                  <div className="fw-medium">{line.title}</div>
                  <div className="small text-muted">
                    ${line.price.toFixed(2)} × {line.quantity}
                  </div>
                </div>
                <span className="text-nowrap fw-semibold">
                  ${lineSubtotal(line).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        )}
        <div className="d-flex justify-content-between align-items-center border-top pt-2">
          <span className="fw-semibold">Items ({unitCount})</span>
          <span className="h5 mb-0">${cartTotal.toFixed(2)}</span>
        </div>
        <Link to="/cart" className="btn btn-primary w-100 mt-3">
          View cart
        </Link>
      </div>
    </div>
  )
}
