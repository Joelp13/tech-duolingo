import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="card navbar">
      <div className="nav-left">
        {/* USER NAVBAR */}
        {user && user.role === "USER" && (
          <>
            <Link to="/">Home</Link>
            <Link to="/game">Game</Link>
            <Link to="/score">Score</Link>
          </>
        )}

        {/* ADMIN NAVBAR (ONLY DASHBOARD) */}
        {user && user.role === "ADMIN" && (
          <Link to="/admin">Dashboard</Link>
        )}

        {!user && <Link to="/login">Login</Link>}
      </div>

      {user && (
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      )}
    </nav>
  );
}

export default Navbar;
