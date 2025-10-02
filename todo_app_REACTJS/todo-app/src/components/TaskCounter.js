
import React from 'react';
import '../styles/TaskCounter.css';

function TaskCounter({ todos }) {
  const completedCount = todos.filter((todo) => todo.completed).length;
  const pendingCount = todos.length - completedCount;

  return (
    <div className="task-counter">
      <span>Total: {todos.length}</span>
      <span>Completed: {completedCount}</span>
      <span>Pending: {pendingCount}</span>
    </div>
  );
}

export default TaskCounter;
