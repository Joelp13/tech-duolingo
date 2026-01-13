import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import AddTermPage from "./pages/AddTermPage";
import TermsPage from "./pages/TermsPage";
import GamePage from "./pages/GamePage";
import ScorePage from "./pages/ScorePage";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="app-container">
          <h1>Code Vocabulary Builder</h1>
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<LoginPage />} />

            {/* USER ROUTES */}
            <Route
              path="/game"
              element={
                <ProtectedRoute role="USER">
                  <GamePage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/score"
              element={
                <ProtectedRoute role="USER">
                  <ScorePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute role="ADMIN">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
