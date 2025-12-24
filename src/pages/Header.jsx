import { NavLink } from "react-router-dom"
function Header() {
  return (
    <div className="container bg-secondary-subtle shadow">
      <header className="border-bottom lh-1 py-3">
        <div className="row flex-nowrap justify-content-between align-items-center">
          <div className="col-4">
            <NavLink
              className="blog-header-logo text-body-emphasis text-decoration-none"
              to="/"
              >React AI Blog</NavLink>
          </div>
          <div className="col-4">
          <div className="nav-scroller py-1 mb-3 border-bottom">
            <nav className="nav nav-underline justify-content-center">
              <NavLink className="nav-item nav-link link-body-emphasis" to="/"
                >Home</NavLink>
              <NavLink className="nav-item nav-link link-body-emphasis" to="/about">About</NavLink>
              <NavLink className="nav-item nav-link link-body-emphasis" to="/contact">Contact</NavLink>
            </nav>
          </div>
          </div>
          <div className="col-4 d-flex justify-content-end align-items-center">
            <NavLink className="btn btn-sm btn-outline-secondary" to="/blogs/create">Create Blog</NavLink>
            </div>
        </div>
        </header>
        </div>
    );
}
export default Header;