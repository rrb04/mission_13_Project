import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function CartPage() {
  const navigate = useNavigate()
  const { items, cartTotal, lineSubtotal, setLineQuantity, removeLine } =
    useCart()

  const continueShopping = () => {
    navigate('/', { state: { restoreBrowse: true } })
  }

  return (
    <div className="container py-4">
      <nav className="navbar navbar-light bg-light mb-4 border rounded px-3">
        <div className="container-fluid px-0 d-flex justify-content-between align-items-center">
          <Link to="/" className="navbar-brand mb-0 fs-5">
            Online Bookstore
          </Link>
          <Link to="/" className="btn btn-outline-primary btn-sm">
            Book list
          </Link>
        </div>
      </nav>

      <div className="card shadow-sm">
        <div className="card-body">
          <h1 className="h4 mb-3">Shopping cart</h1>

          {items.length === 0 ? (
            <p className="text-muted mb-4">Your cart is empty.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Title</th>
                    <th className="text-end">Price</th>
                    <th className="text-center" style={{ width: '8rem' }}>
                      Qty
                    </th>
                    <th className="text-end">Subtotal</th>
                    <th aria-label="Remove" style={{ width: '1%' }} />
                  </tr>
                </thead>
                <tbody>
                  {items.map((line) => (
                    <tr key={line.bookId}>
                      <td>{line.title}</td>
                      <td className="text-end">${line.price.toFixed(2)}</td>
                      <td>
                        <input
                          type="number"
                          min={1}
                          className="form-control form-control-sm text-center"
                          value={line.quantity}
                          onChange={(e) =>
                            setLineQuantity(
                              line.bookId,
                              Number(e.target.value) || 0,
                            )
                          }
                        />
                      </td>
                      <td className="text-end fw-semibold">
                        ${lineSubtotal(line).toFixed(2)}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => removeLine(line.bookId)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th colSpan={3} className="text-end">
                      Total
                    </th>
                    <th className="text-end">${cartTotal.toFixed(2)}</th>
                    <td />
                  </tr>
                </tfoot>
              </table>
            </div>
          )}

          <div className="d-flex flex-wrap gap-2 mt-3">
            <button
              type="button"
              className="btn btn-primary"
              onClick={continueShopping}
            >
              Continue shopping
            </button>
            <Link to="/" className="btn btn-outline-secondary">
              Back to list
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
