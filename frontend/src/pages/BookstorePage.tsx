import { Toast } from 'bootstrap'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import CartSummary from '../components/CartSummary'
import { BROWSE_STORAGE_KEY, useCart } from '../context/CartContext'
import { API_BOOKS_BASE } from '../config/api'
import type { Book, BrowseSnapshot } from '../types/book'

const API_BASE = API_BOOKS_BASE

export default function BookstorePage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { addToCart, unitCount } = useCart()
  const toastRef = useRef<HTMLDivElement>(null)

  const [books, setBooks] = useState<Book[]>([])
  const [totalBooks, setTotalBooks] = useState(0)
  const [pageSize, setPageSize] = useState(5)
  const [pageNum, setPageNum] = useState(1)
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [bookCategory, setBookCategory] = useState('')
  const [categories, setCategories] = useState<string[]>([])

  useEffect(() => {
    fetch(`${API_BASE}/categories`)
      .then((res) => res.json())
      .then((data: string[]) => setCategories(Array.isArray(data) ? data : []))
      .catch(() => setCategories([]))
  }, [])

  useEffect(() => {
    const state = location.state as { restoreBrowse?: boolean } | undefined
    if (!state?.restoreBrowse) return
    const raw = sessionStorage.getItem(BROWSE_STORAGE_KEY)
    if (raw) {
      try {
        const b = JSON.parse(raw) as BrowseSnapshot
        setPageNum(b.pageNum)
        setPageSize(b.pageSize)
        setSortOrder(b.sortOrder)
        setBookCategory(b.bookCategory)
      } catch {
        /* ignore invalid snapshot */
      }
    }
    navigate('/', { replace: true })
  }, [location.state, navigate])

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(totalBooks / pageSize)),
    [totalBooks, pageSize],
  )

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true)
      setError('')
      try {
        const params = new URLSearchParams({
          pageSize: String(pageSize),
          pageNum: String(pageNum),
          sortBy: 'title',
          sortOrder,
        })
        if (bookCategory) params.set('category', bookCategory)
        const apiUrl = `${API_BASE}?${params.toString()}`
        const response = await fetch(apiUrl)
        if (!response.ok) {
          throw new Error('Unable to load books from the API.')
        }
        const data = (await response.json()) as {
          books: Book[]
          totalNumBooks: number
        }
        setBooks(data.books)
        setTotalBooks(data.totalNumBooks)
      } catch {
        setError('Could not connect to the API. Start the backend and try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchBooks()
  }, [pageSize, pageNum, sortOrder, bookCategory])

  useEffect(() => {
    if (pageNum > totalPages) {
      setPageNum(totalPages)
    }
  }, [pageNum, totalPages])

  const pageNumbers = useMemo(
    () => Array.from({ length: totalPages }, (_, i) => i + 1),
    [totalPages],
  )

  const browseSnapshot = useCallback(
    (): BrowseSnapshot => ({
      pageNum,
      pageSize,
      sortOrder,
      bookCategory,
    }),
    [pageNum, pageSize, sortOrder, bookCategory],
  )

  const showAddedToast = useCallback(() => {
    const el = toastRef.current
    if (el) {
      Toast.getOrCreateInstance(el).show()
    }
  }, [])

  const handleAddToCart = (book: Book) => {
    addToCart(book, 1, browseSnapshot())
    showAddedToast()
  }

  return (
    <div className="container py-4">
      <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4 border rounded px-3">
        <div className="container-fluid px-0">
          <span className="navbar-brand mb-0 fs-5">Online Bookstore</span>
          <div className="d-flex flex-wrap gap-2 align-items-center">
            <button
              type="button"
              className="btn btn-outline-secondary d-lg-none"
              data-bs-toggle="offcanvas"
              data-bs-target="#cartOffcanvas"
              aria-controls="cartOffcanvas"
            >
              Quick cart
            </button>
            <Link
              to="/adminbooks"
              className="btn btn-outline-dark btn-sm"
            >
              Admin books
            </Link>
            <Link
              to="/cart"
              className="btn btn-primary position-relative"
            >
              Cart
              {unitCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {unitCount}
                  <span className="visually-hidden">items in cart</span>
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <h1 className="h4 mb-3">Browse books</h1>

              <div className="row g-3 align-items-end mb-3">
                <div className="col-sm-6 col-md-4">
                  <label htmlFor="pageSize" className="form-label">
                    Results per page
                  </label>
                  <select
                    id="pageSize"
                    className="form-select"
                    value={pageSize}
                    onChange={(e) => {
                      setPageSize(Number(e.target.value))
                      setPageNum(1)
                    }}
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={15}>15</option>
                  </select>
                </div>

                <div className="col-sm-6 col-md-4">
                  <label htmlFor="sortOrder" className="form-label">
                    Sort by title
                  </label>
                  <select
                    id="sortOrder"
                    className="form-select"
                    value={sortOrder}
                    onChange={(e) => {
                      setSortOrder(e.target.value as 'asc' | 'desc')
                      setPageNum(1)
                    }}
                  >
                    <option value="asc">A to Z</option>
                    <option value="desc">Z to A</option>
                  </select>
                </div>

                <div className="col-sm-6 col-md-4">
                  <label htmlFor="bookCategory" className="form-label">
                    Category
                  </label>
                  <select
                    id="bookCategory"
                    className="form-select"
                    value={bookCategory}
                    onChange={(e) => {
                      setBookCategory(e.target.value)
                      setPageNum(1)
                    }}
                  >
                    <option value="">All Categories</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {error && <div className="alert alert-danger">{error}</div>}

              {loading ? (
                <p className="mb-0 py-4">Loading books…</p>
              ) : (
                <>
                  <div className="table-responsive">
                    <table className="table table-striped table-bordered align-middle">
                      <thead className="table-dark">
                        <tr>
                          <th>Title</th>
                          <th>Author</th>
                          <th>Publisher</th>
                          <th>ISBN</th>
                          <th>Classification</th>
                          <th>Category</th>
                          <th>Pages</th>
                          <th>Price</th>
                          <th scope="col">Cart</th>
                        </tr>
                      </thead>
                      <tbody>
                        {books.map((book) => (
                          <tr key={book.bookId}>
                            <td>{book.title}</td>
                            <td>{book.author}</td>
                            <td>{book.publisher}</td>
                            <td>{book.isbn}</td>
                            <td>{book.classification}</td>
                            <td>{book.category}</td>
                            <td>{book.pageCount}</td>
                            <td>${book.price.toFixed(2)}</td>
                            <td>
                              <button
                                type="button"
                                className="btn btn-sm btn-success"
                                onClick={() => handleAddToCart(book)}
                              >
                                Add
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="d-flex flex-wrap gap-2 mt-3">
                    <button
                      type="button"
                      className="btn btn-outline-primary"
                      disabled={pageNum === 1}
                      onClick={() => setPageNum((prev) => Math.max(1, prev - 1))}
                    >
                      Previous
                    </button>

                    {pageNumbers.map((page) => (
                      <button
                        key={page}
                        type="button"
                        className={`btn ${page === pageNum ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => setPageNum(page)}
                      >
                        {page}
                      </button>
                    ))}

                    <button
                      type="button"
                      className="btn btn-outline-primary"
                      disabled={pageNum === totalPages}
                      onClick={() =>
                        setPageNum((prev) => Math.min(totalPages, prev + 1))
                      }
                    >
                      Next
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-4 d-none d-lg-block">
          <div className="sticky-top" style={{ top: '1rem' }}>
            <CartSummary />
          </div>
        </div>
      </div>

      <div
        className="offcanvas offcanvas-end"
        tabIndex={-1}
        id="cartOffcanvas"
        aria-labelledby="cartOffcanvasLabel"
      >
        <div className="offcanvas-header border-bottom">
          <h5 className="offcanvas-title" id="cartOffcanvasLabel">
            Your cart
          </h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>
        <div className="offcanvas-body">
          <CartSummary className="border-0 shadow-sm" />
        </div>
      </div>

      <div className="toast-container position-fixed bottom-0 end-0 p-3">
        <div
          ref={toastRef}
          id="addToCartToast"
          className="toast"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
        >
          <div className="toast-header">
            <strong className="me-auto">Bookstore</strong>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="toast"
              aria-label="Close"
            />
          </div>
          <div className="toast-body">Added to your cart.</div>
        </div>
      </div>
    </div>
  )
}
