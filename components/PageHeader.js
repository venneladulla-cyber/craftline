import Link from "next/link";

const navItems = [
  { label: "About Us", href: "/about" },
  { label: "Shop", href: "/shop" },
  { label: "Understand the Craft", href: "/craft" },
  { label: "Customer Account", href: "/account" },
  { label: "Impact", href: "/impact" },
];

/**
 * @param {string} active - which nav item to highlight (matches href)
 * @param {{label:string, href?:string}[]} crumbs - breadcrumb trail; last item has no href (current page)
 */
export default function PageHeader({ active, crumbs }) {
  return (
    <>
      <div className="site-header">
        <nav className="nav-links">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={active === item.href ? "active" : ""}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="accent-bar" />
      {crumbs && (
        <div className="breadcrumb-bar">
          {crumbs.map((c, i) =>
            i === crumbs.length - 1 ? (
              <span key={c.label} className="current">
                {c.label}
              </span>
            ) : (
              <span key={c.label}>
                <Link href={c.href}>{c.label}</Link>
                <span className="sep">/</span>
              </span>
            )
          )}
        </div>
      )}
    </>
  );
}
