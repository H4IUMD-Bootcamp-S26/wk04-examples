import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import Todo from "./Todo";

const CorrectExample = () => {
  const [tasks, setTasks] = useState([]);

  const handleClick = () => {
    // uuidv4 creates a random number
    const newTask = uuidv4();
    setTasks(() => [newTask, ...tasks]);
  };

  return (
    <div className="todo-list">
      <h3>Correct (using unique keys)</h3>
      <button onClick={handleClick}>Add todo</button>
      {tasks.map((task) => (
        <Todo key={task} name={task.slice(0, 5)} />
      ))}
    </div>
  );
};

export default CorrectExample;

