import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Book, BrowseSnapshot, CartLine } from '../types/book'

const CART_STORAGE_KEY = 'bookstore-cart'
const BROWSE_STORAGE_KEY = 'bookstore-browse'

type CartContextValue = {
  items: CartLine[]
  cartTotal: number
  distinctLineCount: number
  unitCount: number
  addToCart: (book: Book, quantity: number, browse: BrowseSnapshot) => void
  setLineQuantity: (bookId: number, quantity: number) => void
  removeLine: (bookId: number) => void
  lineSubtotal: (line: CartLine) => number
}

const CartContext = createContext<CartContextValue | null>(null)

function loadCartFromStorage(): CartLine[] {
  try {
    const raw = sessionStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as CartLine[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>(loadCartFromStorage)

  useEffect(() => {
    sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addToCart = useCallback(
    (book: Book, quantity: number, browse: BrowseSnapshot) => {
      sessionStorage.setItem(BROWSE_STORAGE_KEY, JSON.stringify(browse))
      setItems((prev) => {
        const idx = prev.findIndex((l) => l.bookId === book.bookId)
        if (idx >= 0) {
          const next = [...prev]
          const line = next[idx]
          next[idx] = {
            ...line,
            quantity: line.quantity + quantity,
          }
          return next
        }
        return [
          ...prev,
          {
            bookId: book.bookId,
            title: book.title,
            price: book.price,
            quantity,
          },
        ]
      })
    },
    [],
  )

  const setLineQuantity = useCallback((bookId: number, quantity: number) => {
    const q = Math.max(0, Math.floor(quantity))
    setItems((prev) => {
      if (q === 0) return prev.filter((l) => l.bookId !== bookId)
      return prev.map((l) =>
        l.bookId === bookId ? { ...l, quantity: q } : l,
      )
    })
  }, [])

  const removeLine = useCallback((bookId: number) => {
    setItems((prev) => prev.filter((l) => l.bookId !== bookId))
  }, [])

  const lineSubtotal = useCallback((line: CartLine) => line.price * line.quantity, [])

  const cartTotal = useMemo(
    () => items.reduce((sum, line) => sum + line.price * line.quantity, 0),
    [items],
  )

  const distinctLineCount = items.length
  const unitCount = useMemo(
    () => items.reduce((sum, line) => sum + line.quantity, 0),
    [items],
  )

  const value = useMemo(
    () => ({
      items,
      cartTotal,
      distinctLineCount,
      unitCount,
      addToCart,
      setLineQuantity,
      removeLine,
      lineSubtotal,
    }),
    [
      items,
      cartTotal,
      distinctLineCount,
      unitCount,
      addToCart,
      setLineQuantity,
      removeLine,
      lineSubtotal,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

export { BROWSE_STORAGE_KEY }
