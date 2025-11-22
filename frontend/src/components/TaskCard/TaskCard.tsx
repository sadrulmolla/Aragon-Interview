import React from 'react';
import { Task } from '../../types';
import './TaskCard.css';

interface TaskCardProps {
  task: Task;
}

const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  return (
    <div className="task-card">
      <h4 className="task-title">{task.title}</h4>
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}
      <div className="task-subtasks">
        <span>0 of 0 subtasks</span>
      </div>
    </div>
  );
};

export default TaskCard;
