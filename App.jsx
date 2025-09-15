import React, { useState, useEffect } from "react";
import "./App.css";
import AddTask from "./Component/AddTask";
import ListTask from "./Component/ListTask";

function App() {
  const [add, setAdd] = useState("home");
  const [tasks, setTasks] = useState([]);
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    setTasks(savedTasks);
  },[]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    const newTask = {...task, id: Date.now() };
    setTasks([...tasks, newTask]);
    setAdd("home");
  };

  const updateTasks = (newTasks) => {
    setTasks(newTasks);

  };

  return (
    <div className="app">
      <h1>To-Do List</h1>

      {add=="home"&& (
        <div className="buttons">
          <button onClick={() => setAdd("add")}>Add Task</button>
          <button onClick={() => setAdd("list")}>List Task</button>
        </div>
      )}

      {add=="add" && <AddTask onSave={addTask} />}
      {add== "list" && (
        <ListTask tasks={tasks} setTasks={updateTasks} onBack={() => setAdd("home")} />
      )}
    </div>
  );
}

export default App;
