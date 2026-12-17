import Link from "next/link";

export function SiteNavbar() {
  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <Link className="logo" href="/">
          <span className="logo-mark">
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              <path d="M13 2 L4 14 h7 l-2 8 9-12 h-7 z" />
            </svg>
          </span>
          OvixAI
        </Link>
        <nav aria-label="主导航">
          <Link href="/">首页</Link>
          <Link href="/#projects">作品集</Link>
        </nav>
      </div>
    </header>
  );
}
