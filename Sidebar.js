import { Link, useLocation } from "react-router-dom";

function Sidebar() {

  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? "active-link" : "";
  };

  return (
    <div className="sidebar">

      <h4 className="mb-4">📚 Library</h4>

      <ul style={{ listStyle: "none", padding: 0 }}>

        <li className="mb-3">
          <Link to="/dashboard" className={isActive("/dashboard")}>
            Dashboard
          </Link>
        </li>

        <li className="mb-3">
          <Link to="/items" className={isActive("/items")}>
            Items
          </Link>
        </li>

        <li className="mb-3">
          <Link to="/add-item" className={isActive("/add")}>
            Add Item
          </Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;