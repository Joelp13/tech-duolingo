import { useState, useContext } from "react";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";

function Game() {
  const [question, setQuestion] = useState(null);
  const [guess, setGuess] = useState("");
  const [result, setResult] = useState(null);

  const { user } = useContext(AuthContext);

  const getQuestion = async () => {
    const res = await API.get("/terms/game/question");
    setQuestion(res.data);
    setResult(null);
    setGuess("");
  };

  const submitGuess = async () => {
    const res = await API.post("/terms/game/guess", {
      termId: question.termId,
      userGuess: guess,
      username: user.username
    });

    setResult(res.data);
  };

  return (
    <div className="card">
      <button onClick={getQuestion}>Get Question</button>

      {question && (
        <>
          <p><strong>Definition:</strong> {question.definition}</p>

          <input
            value={guess}
            onChange={e => setGuess(e.target.value)}
            placeholder="Your Guess"
          />

          <button onClick={submitGuess}>Submit Guess</button>
        </>
      )}

      {result && (
        <p className={result.correct ? "result-correct" : "result-wrong"}>
          {result.correct ? "Correct!" : "Wrong!"}
        </p>
      )}
    </div>
  );
}

export default Game;
