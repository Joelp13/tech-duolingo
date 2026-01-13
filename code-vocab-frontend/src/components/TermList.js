import { useEffect, useState } from "react";
import API from "../api/api";

function TermList() {
  const [terms, setTerms] = useState([]);

  useEffect(() => {
    API.get("/terms/all").then(res => setTerms(res.data));
  }, []);

  return (
    <div className="card">
      <ul>
        {terms.map(term => (
          <li key={term.id}>
            <strong>{term.term}</strong> – {term.definition}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TermList;
