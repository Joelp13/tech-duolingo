import API from "../api/api";

function DeleteAll() {
  const deleteAll = async () => {
    await API.delete("/terms/all");
    alert("All terms deleted");
  };

  return <button onClick={deleteAll}>Delete All Terms</button>;
}

export default DeleteAll;
