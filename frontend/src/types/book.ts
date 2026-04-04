export type Book = {
  bookId: number
  title: string
  author: string
  publisher: string
  isbn: string
  classification: string
  category: string
  pageCount: number
  price: number
}

/** Payload for create/update (no BookId). */
export type BookInput = Omit<Book, 'bookId'>

export type BrowseSnapshot = {
  pageNum: number
  pageSize: number
  sortOrder: 'asc' | 'desc'
  bookCategory: string
}

export type CartLine = {
  bookId: number
  title: string
  price: number
  quantity: number
}
