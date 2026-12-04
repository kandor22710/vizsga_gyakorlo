import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="nav justify-content-center bg-light p-2">

      <NavLink className="nav-link" to="/">
        Kezdőoldal
      </NavLink>

      <NavLink className="nav-link" to="/bolygok">
        Az égitestek
      </NavLink>

      <NavLink className="nav-link" to="/hozzaadas">
        Új égitest feltöltése
      </NavLink>

      <NavLink className="nav-link" to="/bolygotorles">
        Égitest törlése
      </NavLink>

    </nav>
  );
}

export default Navbar;