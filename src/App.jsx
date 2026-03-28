import { BrowserRouter, Routes, Route, NavLink, useParams } from "react-router-dom"
import "./App.css"
import Home from "./Home"
import About from "./About"
import Contact from "./Contact"
import Products from "./Products"
import Phone from "./Phone"
import Laptop from "./Laptop"

function App() {

  function User(){
    const {id} = useParams()
    return (
      <section className="status-card">
        <span className="page-eyebrow">Profile</span>
        <h1 className="page-title">User #{id}</h1>
        <p className="page-description">
          Dynamic route parameter successfully load hua hai. Aap alag user IDs ke saath
          route test kar sakte ho: <code>/user/21</code>, <code>/user/99</code>, etc.
        </p>
      </section>
    )
  }

  function NotFound(){
    return (
      <section className="status-card">
        <span className="page-eyebrow">Error</span>
        <h1 className="page-title">404 - Page Not Found</h1>
        <p className="page-description">
          Jo route aapne open kiya hai wo available nahi hai. Top navigation se kisi valid
          page par jaakar explore karein.
        </p>
      </section>
    )
  }

  function ProductIntro() {
    return (
      <div className="subpage-card">
        <strong>👋 Product category select karein:</strong> Phone ya Laptop.
      </div>
    )
  }

  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="topbar">
          <div className="brand">React Router UI</div>
          <nav className="menu">
            <NavLink to="/" className={({isActive}) => `menu-link${isActive ? " active" : ""}`}>Home</NavLink>
            <NavLink to="/about" className={({isActive}) => `menu-link${isActive ? " active" : ""}`}>About</NavLink>
            <NavLink to="/contact" className={({isActive}) => `menu-link${isActive ? " active" : ""}`}>Contact</NavLink>
            <NavLink to="/user/10" className={({isActive}) => `menu-link${isActive ? " active" : ""}`}>User</NavLink>
            <NavLink to="/products" className={({isActive}) => `menu-link${isActive ? " active" : ""}`}>Products</NavLink>

          </nav>
        </header>

        <main className="page-wrap">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/user/:id" element={<User />} />
            <Route path="/products" element={<Products />} >
               <Route index element={<ProductIntro />} />
               <Route path="phone" element={<Phone />} />
               <Route path="laptop" element={<Laptop />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
