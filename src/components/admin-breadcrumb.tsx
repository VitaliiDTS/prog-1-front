import Link from "next/link";

interface AdminBreadcrumbProps {
  parents: { href: string; label: string }[];
  current: string;
}

export function AdminBreadcrumb({ parents, current }: AdminBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      {parents.map(({ href, label }) => (
        <span key={href}>
          <Link href={href} className="hover:text-accent-strong">
            {label}
          </Link>
          <span aria-hidden="true"> / </span>
        </span>
      ))}
      <span aria-current="page" className="font-semibold text-ink">
        {current}
      </span>
    </nav>
  );
}
