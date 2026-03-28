import { NavLink, Outlet } from "react-router-dom"
export default function Products() {
  return (
    <section className="page-card">
      <span className="page-eyebrow">Products</span>
      <h1 className="page-title">Products Page</h1>
      <p className="page-description">
        Hamare products modern business needs ko dhyan me rakhkar banaye gaye hain.
        Yeh fast, reliable aur user-friendly solutions provide karte hain jo aapke
        kaam ko aasaan aur efficient banate hain.
      </p>

      <nav className="sub-nav">
        <NavLink to="phone" className={({ isActive }) => `menu-link${isActive ? " active" : ""}`}>Phone</NavLink>
        <NavLink to="laptop" className={({ isActive }) => `menu-link${isActive ? " active" : ""}`}>Laptop</NavLink>
      </nav>

      <div className="nested-content">
        <Outlet />
      </div>

      <div className="feature-grid">
        <div className="feature-item">🚀 SaaS Platform</div>
        <div className="feature-item">📊 Analytics Tool</div>
        <div className="feature-item">🛒 E-commerce System</div>
      </div>
    </section>
  )
}