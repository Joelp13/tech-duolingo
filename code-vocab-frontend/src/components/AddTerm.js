import { useState } from "react";
import API from "../api/api";

function AddTerm() {
  const [term, setTerm] = useState("");
  const [definition, setDefinition] = useState("");
  const [example, setExample] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/terms", { term, definition, example });
    setTerm("");
    setDefinition("");
    setExample("");
    alert("Term added!");
  };

  return (
    <div className="card">
      <h3>Add New Term</h3>
      <form onSubmit={handleSubmit}>
        <input placeholder="Term" value={term} onChange={e => setTerm(e.target.value)} />
        <input placeholder="Definition" value={definition} onChange={e => setDefinition(e.target.value)} />
        <input placeholder="Example" value={example} onChange={e => setExample(e.target.value)} />
        <button>Add</button>
      </form>
    </div>
  );
}

export default AddTerm;
