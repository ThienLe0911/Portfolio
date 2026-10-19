// Tạo id anchor từ tiêu đề section: "Trade-offs" -> "trade-offs".
export function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
