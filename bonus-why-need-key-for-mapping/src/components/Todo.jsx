import { useState } from "react";

const Todo = ({name}) => {
  const [isCompleted, setIsCompleted] = useState(false);

  const handleChange = () => {
    setIsCompleted(!isCompleted);
  }

  return (
    <div className="todo">
      <label>
        <input type="checkbox" checked={isCompleted} onChange={handleChange} />
        {name}
      </label>
    </div>
  );
};

export default Todo;
