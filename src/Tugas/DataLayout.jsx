import { NavLink, Outlet, useLocation } from "react-router-dom";
import "./data.css";

export default function DataLayout() {
  const location = useLocation();

  return (
    <>
      <div>
        <h1>This is Header</h1>
      </div>

      <div>
        <nav>
          <ul>
            <li>
              <NavLink to="products">Products</NavLink>
            </li>
            <li>
              <NavLink to="sellers">Sellers</NavLink>
            </li>
            <li>
              <NavLink to="customers">Customers</NavLink>
            </li>
          </ul>
        </nav>
      </div>

      <div>
        <Outlet />
      </div>

      <div>
        <p>This is footer</p>
        <p>
          Location: {location.pathname}
          {location.search}
          {location.hash}
        </p>
      </div>
    </>
  );
}