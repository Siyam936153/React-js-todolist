import React from "react";

function ListTask({ tasks, setTasks, onBack }) {
  const Delete = (id) => {
    const newTasks = tasks.filter((t) => t.id !== id);
    setTasks(newTasks);
  };

  const Edit = (id) => {
    const title = prompt("Enter New Title");
    const description = prompt("Enter New Description");
    if (!title) return;

    const newTasks = tasks.map((t) =>
      t.id === id ? { ...t, title, description } : t
    );
    setTasks(newTasks);
  };

  return (
    <div>
      <h2>Task List</h2>
      {tasks.length === 0 && <p>No tasks available</p>}
      <ul style={{ listStyle: "none", padding: 0, width: "100%", maxWidth: 600 }}>
        {tasks.map((t) => (
          <li key={t.id}>
            <p>ID: {t.id}</p>
            <strong>Title: {t.title}</strong>
            <p>Description: {t.description}</p>
            <button onClick={() =>Edit(t.id)} style={{ marginRight: "10px" }}>
              Edit
            </button>
            <button onClick={() =>Delete(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
      <button onClick={onBack} style={{ marginTop: "10px" }}> Back</button>
    </div>
  );
}

export default ListTask;
