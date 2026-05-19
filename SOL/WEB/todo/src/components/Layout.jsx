import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container px-3">
          <NavLink className="navbar-brand" to="/lista">
            Felhasználók
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto gap-2">
              <li className="nav-item">
                <NavLink className="nav-link" to="/lista">
                  Lista
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/uj">
                  Új
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/szerkeszt">
                  Szerkesztés
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <main className="container-fluid">
        <Outlet />
      </main>
    </>
  );
}
