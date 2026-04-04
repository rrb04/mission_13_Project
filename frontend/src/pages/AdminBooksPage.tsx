import { Modal } from 'bootstrap'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { API_BOOKS_BASE } from '../config/api'
import type { Book, BookInput } from '../types/book'

const emptyInput = (): BookInput => ({
  title: '',
  author: '',
  publisher: '',
  isbn: '',
  classification: '',
  category: '',
  pageCount: 1,
  price: 0,
})

/** Display for edit mode (2 decimal cents; whole dollars without “.00”). */
function formatPriceForInput(price: number): string {
  if (!Number.isFinite(price)) return ''
  const rounded = Math.round(price * 100) / 100
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2)
}

export default function AdminBooksPage() {
  const modalRef = useRef<HTMLDivElement>(null)
  const modalInstanceRef = useRef<Modal | null>(null)

  const [books, setBooks] = useState<Book[]>([])
  const [totalBooks, setTotalBooks] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formError, setFormError] = useState('')

  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [form, setForm] = useState<BookInput>(emptyInput)
  /** String state so price / page count can be cleared while typing (same issue as `type="number"` + coercion). */
  const [priceStr, setPriceStr] = useState('')
  const [pageCountStr, setPageCountStr] = useState('')

  const loadBooks = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const params = new URLSearchParams({
        pageSize: '5000',
        pageNum: '1',
        sortBy: 'title',
        sortOrder: 'asc',
      })
      const res = await fetch(`${API_BOOKS_BASE}?${params}`)
      if (!res.ok) {
        throw new Error('Failed to load books')
      }
      const data = (await res.json()) as {
        books: Book[]
        totalNumBooks: number
      }
      setBooks(data.books)
      setTotalBooks(data.totalNumBooks)
    } catch {
      setError(
        'Could not load books. Ensure the API is running and CORS allows this origin.',
      )
      setBooks([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadBooks()
  }, [loadBooks])

  useEffect(() => {
    const el = modalRef.current
    if (!el) return
    modalInstanceRef.current = Modal.getOrCreateInstance(el)
    return () => {
      modalInstanceRef.current?.dispose()
      modalInstanceRef.current = null
    }
  }, [])

  const openAddModal = () => {
    setModalMode('add')
    setEditingId(null)
    setForm(emptyInput())
    setPriceStr('')
    setPageCountStr('')
    setFormError('')
    modalInstanceRef.current?.show()
  }

  const openEditModal = (book: Book) => {
    setModalMode('edit')
    setEditingId(book.bookId)
    setForm({
      title: book.title,
      author: book.author,
      publisher: book.publisher,
      isbn: book.isbn,
      classification: book.classification,
      category: book.category,
      pageCount: book.pageCount,
      price: book.price,
    })
    setPriceStr(formatPriceForInput(book.price))
    setPageCountStr(String(book.pageCount))
    setFormError('')
    modalInstanceRef.current?.show()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError('')

    const parsedPrice = parseFloat(priceStr.trim().replace(',', '.'))
    if (priceStr.trim() === '' || Number.isNaN(parsedPrice) || parsedPrice < 0) {
      setFormError('Enter a valid price (0 or greater).')
      return
    }

    const parsedPageCount = parseInt(pageCountStr.trim(), 10)
    if (
      pageCountStr.trim() === '' ||
      Number.isNaN(parsedPageCount) ||
      parsedPageCount < 1
    ) {
      setFormError('Enter a valid page count (whole number 1 or greater).')
      return
    }

    const payload: BookInput = {
      ...form,
      title: form.title.trim(),
      author: form.author.trim(),
      publisher: form.publisher.trim(),
      isbn: form.isbn.trim(),
      classification: form.classification.trim(),
      category: form.category.trim(),
      pageCount: parsedPageCount,
      price: parsedPrice,
    }

    if (
      !payload.title ||
      !payload.author ||
      !payload.publisher ||
      !payload.isbn
    ) {
      setFormError('Please fill in all required fields.')
      return
    }

    try {
      if (modalMode === 'add') {
        const res = await fetch(API_BOOKS_BASE, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!res.ok) {
          const text = await res.text()
          throw new Error(text || 'Create failed')
        }
      } else if (editingId != null) {
        const res = await fetch(`${API_BOOKS_BASE}/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!res.ok) {
          const text = await res.text()
          throw new Error(text || 'Update failed')
        }
      }
      modalInstanceRef.current?.hide()
      await loadBooks()
    } catch {
      setFormError('Save failed. Check the API and try again.')
    }
  }

  const handleDelete = async (book: Book) => {
    if (
      !window.confirm(
        `Delete "${book.title}"? This cannot be undone.`,
      )
    ) {
      return
    }
    setError('')
    try {
      const res = await fetch(`${API_BOOKS_BASE}/${book.bookId}`, {
        method: 'DELETE',
      })
      if (!res.ok) {
        throw new Error('Delete failed')
      }
      await loadBooks()
    } catch {
      setError('Delete failed. Check the API and try again.')
    }
  }

  return (
    <div className="container py-4">
      <nav className="navbar navbar-light bg-light mb-4 border rounded px-3">
        <div className="container-fluid px-0 d-flex flex-wrap justify-content-between align-items-center gap-2">
          <Link to="/" className="navbar-brand mb-0 fs-5">
            Online Bookstore
          </Link>
          <div className="d-flex flex-wrap gap-2">
            <Link to="/" className="btn btn-outline-primary btn-sm">
              Book list
            </Link>
            <Link to="/cart" className="btn btn-outline-secondary btn-sm">
              Cart
            </Link>
          </div>
        </div>
      </nav>

      <div className="card shadow-sm">
        <div className="card-body">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <h1 className="h4 mb-0">Admin — manage books</h1>
            <button
              type="button"
              className="btn btn-primary"
              onClick={openAddModal}
            >
              Add book
            </button>
          </div>

          <p className="text-muted small mb-3">
            Showing {books.length} of {totalBooks} book(s). Use Add book to
            create a row, or Edit / Delete on each row.
          </p>

          {error && <div className="alert alert-danger">{error}</div>}

          {loading ? (
            <p className="mb-0 py-4">Loading books…</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-bordered align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Publisher</th>
                    <th>ISBN</th>
                    <th>Category</th>
                    <th>Pages</th>
                    <th>Price</th>
                    <th style={{ width: '1%' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map((book) => (
                    <tr key={book.bookId}>
                      <td>{book.title}</td>
                      <td>{book.author}</td>
                      <td>{book.publisher}</td>
                      <td>{book.isbn}</td>
                      <td>{book.category}</td>
                      <td>{book.pageCount}</td>
                      <td>${book.price.toFixed(2)}</td>
                      <td className="text-nowrap">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-primary me-1"
                          onClick={() => openEditModal(book)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => void handleDelete(book)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div
        ref={modalRef}
        className="modal fade"
        id="bookAdminModal"
        tabIndex={-1}
        aria-labelledby="bookAdminModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title h5" id="bookAdminModalLabel">
                {modalMode === 'add' ? 'Add book' : 'Edit book'}
              </h2>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              />
            </div>
            <form onSubmit={(e) => void handleSubmit(e)}>
              <div className="modal-body">
                {formError && (
                  <div className="alert alert-warning">{formError}</div>
                )}
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label" htmlFor="admin-title">
                      Title
                    </label>
                    <input
                      id="admin-title"
                      className="form-control"
                      value={form.title}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, title: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="admin-author">
                      Author
                    </label>
                    <input
                      id="admin-author"
                      className="form-control"
                      value={form.author}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, author: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="admin-publisher">
                      Publisher
                    </label>
                    <input
                      id="admin-publisher"
                      className="form-control"
                      value={form.publisher}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, publisher: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="admin-isbn">
                      ISBN
                    </label>
                    <input
                      id="admin-isbn"
                      className="form-control"
                      value={form.isbn}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, isbn: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label
                      className="form-label"
                      htmlFor="admin-classification"
                    >
                      Classification
                    </label>
                    <input
                      id="admin-classification"
                      className="form-control"
                      value={form.classification}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          classification: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="admin-category">
                      Category
                    </label>
                    <input
                      id="admin-category"
                      className="form-control"
                      value={form.category}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, category: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label" htmlFor="admin-pages">
                      Page count
                    </label>
                    <input
                      id="admin-pages"
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      className="form-control"
                      placeholder="1"
                      value={pageCountStr}
                      onChange={(e) => {
                        const v = e.target.value
                        if (v === '' || /^\d+$/.test(v)) {
                          setPageCountStr(v)
                        }
                      }}
                      required
                    />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label" htmlFor="admin-price">
                      Price
                    </label>
                    <input
                      id="admin-price"
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      className="form-control"
                      placeholder="0.00"
                      value={priceStr}
                      onChange={(e) => {
                        const v = e.target.value
                        if (v === '' || /^\d*\.?\d*$/.test(v)) {
                          setPriceStr(v)
                        }
                      }}
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {modalMode === 'add' ? 'Create' : 'Save changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
