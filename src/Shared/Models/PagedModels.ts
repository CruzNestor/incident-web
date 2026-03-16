export interface PagedResponse<T> {
  page: number,
  pageSize: number,
  totalPages: number,
  totalItems: number,
  items: T[],
}