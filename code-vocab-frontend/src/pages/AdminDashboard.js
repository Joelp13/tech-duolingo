import { useEffect, useState } from "react";
import API from "../api/api";
import AddTerm from "../components/AddTerm";
import TermList from "../components/TermList";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("ADD_TERM");
  const [users, setUsers] = useState([]);
  const [scores, setScores] = useState([]);
  const [sortByScore, setSortByScore] = useState(false); // ✅ NEW

  useEffect(() => {
    if (activeTab === "USER_PROGRESS") {
      API.get("/admin/users").then(res => setUsers(res.data));
      API.get("/admin/scores").then(res => setScores(res.data));
    }
  }, [activeTab]);

  const getScoreForUser = (username) =>
    scores.find(score => score.username === username);

  // Merge users + scores
  const usersWithScores = users
    .filter(user => user.role === "USER")
    .map(user => {
      const score = getScoreForUser(user.username);
      return {
        ...user,
        totalAttempts: score ? score.totalAttempts : 0,
        correctAnswers: score ? score.correctAnswers : 0
      };
    });

  // Optional sorting
  const displayedUsers = sortByScore
    ? [...usersWithScores].sort((a, b) => {
        if (b.correctAnswers !== a.correctAnswers) {
          return b.correctAnswers - a.correctAnswers;
        }
        return b.totalAttempts - a.totalAttempts;
      })
    : usersWithScores;

  return (
    <div className="card">
      <h2>Admin Dashboard</h2>

      {/* TABS */}
      <div className="admin-tabs">
        <button
          className={activeTab === "ADD_TERM" ? "active-tab" : ""}
          onClick={() => setActiveTab("ADD_TERM")}
        >
          Add Term
        </button>

        <button
          className={activeTab === "VIEW_TERMS" ? "active-tab" : ""}
          onClick={() => setActiveTab("VIEW_TERMS")}
        >
          View Terms
        </button>

        <button
          className={activeTab === "USER_PROGRESS" ? "active-tab" : ""}
          onClick={() => setActiveTab("USER_PROGRESS")}
        >
          User Progress
        </button>
      </div>

      {/* TAB CONTENT */}
      {activeTab === "ADD_TERM" && <AddTerm />}

      {activeTab === "VIEW_TERMS" && <TermList />}

      {activeTab === "USER_PROGRESS" && (
        <div className="card">
          <h3>User Progress</h3>

          {/* SORT TOGGLE */}
          <button
            style={{ marginBottom: "10px" }}
            onClick={() => setSortByScore(!sortByScore)}
          >
            {sortByScore ? "Clear Sorting" : "Sort by Score"}
          </button>

          <table className="admin-table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Total Attempts</th>
                <th>Correct Answers</th>
              </tr>
            </thead>
            <tbody>
              {displayedUsers.map(user => (
                <tr key={user.id}>
                  <td>{user.username}</td>
                  <td>{user.totalAttempts}</td>
                  <td>{user.correctAnswers}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
