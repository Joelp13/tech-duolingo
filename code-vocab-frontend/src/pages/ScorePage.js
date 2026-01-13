import { useEffect, useState, useContext } from "react";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";

function ScorePage() {
  const { user } = useContext(AuthContext);
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.username) return;

    setLoading(true);

    API.get(`/score/user/${user.username}`)
      .then(res => {
        setScore(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [user]);

  if (loading) {
    return <div className="card">Loading score...</div>;
  }

  return (
    <div className="card">
      <h2>Your Score</h2>

      {score ? (
        <>
          <p><strong>Total Attempts:</strong> {score.totalAttempts}</p>
          <p><strong>Correct Answers:</strong> {score.correctAnswers}</p>
        </>
      ) : (
        <p>No score available yet.</p>
      )}
    </div>
  );
}

export default ScorePage;
