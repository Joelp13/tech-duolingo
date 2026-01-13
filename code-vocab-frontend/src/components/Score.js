import { useEffect, useState } from "react";
import API from "../api/api";

function Score() {
  const [score, setScore] = useState(null);

  useEffect(() => {
    API.get("/terms/game/score").then(res => setScore(res.data));
  }, []);

  if (!score) return null;

  return (
    <div className="card">
      <h3>Score</h3>
      <p>Total Attempts: {score.totalAttempts}</p>
      <p>Correct Answers: {score.correctAnswers}</p>
    </div>
  );
}

export default Score;
