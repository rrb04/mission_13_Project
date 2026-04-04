/** Base URL for books API. Set VITE_API_BASE_URL in production (e.g. your Azure API URL). */
export const API_BOOKS_BASE =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5145/api/books'
