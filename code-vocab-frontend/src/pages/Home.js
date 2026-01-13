import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Home() {
  const { user } = useContext(AuthContext);

  return (
    <div className="card">
      <h2>Welcome to Code Vocabulary Builder</h2>

      {!user && <p>Please login to start learning technical terms.</p>}

      {user && (
        <p>
          Logged in as <strong>{user.role}</strong>. Use the menu to continue.
        </p>
      )}
    </div>
  );
}

export default Home;
