export function SiteNavbar() {
  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <a className="logo" href="/">
          <span className="logo-mark">
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              <path d="M13 2 L4 14 h7 l-2 8 9-12 h-7 z" />
            </svg>
          </span>
          OvixAI
        </a>
        <nav aria-label="主导航">
          <a href="/">首页</a>
          <a href="/#work">作品集</a>
          <a href="/#about">关于</a>
        </nav>
      </div>
    </header>
  );
}
