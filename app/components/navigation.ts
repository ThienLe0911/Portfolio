// Điều hướng toàn site — dùng chung cho NavBar, drawer, Footer.
// v2 L1 (FR-4): brand dẫn về `/` nên không còn link Home riêng.
// "How I work" sẽ do lát L4 thêm khi có trang (và đổi /timeline có redirect).
export const navLinks = [
  { href: '/projects', label: 'Work' },
  { href: '/timeline', label: 'Experience' },
  { href: '/contact', label: 'Contact' },
] as const;

/** Nhãn remote ngắn cho khung site (spec mẹ D2). */
export const remoteTag = 'Remote · GMT+7';

/**
 * Mục nav có đang active không. `projectSlugs` là các slug case study hợp lệ:
 * `/projects/<slug sai>` là trang 404 nên không được tô sáng "Work" (sửa m-1 của v1).
 */
export function isActivePath(pathname: string, href: string, projectSlugs: readonly string[] = []): boolean {
  if (pathname === href) return true;
  if (!pathname.startsWith(`${href}/`)) return false;
  if (href === '/projects') {
    const slug = pathname.slice('/projects/'.length).replace(/\/$/, '');
    return projectSlugs.includes(slug);
  }
  return true;
}
