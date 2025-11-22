import React from 'react';
import { Board as BoardType, Task, TaskStatus } from '../../types';
import TaskCard from '../TaskCard/TaskCard';
import './Board.css';

interface BoardProps {
  board: BoardType | null;
  onAddTask: () => void;
}

const statusConfig = {
  [TaskStatus.TODO]: { label: 'TODO', color: '#49c4e5' },
  [TaskStatus.IN_PROGRESS]: { label: 'DOING', color: '#8471f2' },
  [TaskStatus.DONE]: { label: 'DONE', color: '#67e2ae' },
};

const Board: React.FC<BoardProps> = ({ board, onAddTask }) => {
  if (!board) {
    return (
      <div className="board-empty">
        <p>Select a board to get started</p>
      </div>
    );
  }

  const tasksByStatus = (status: TaskStatus) => {
    return (board.tasks || []).filter((task) => task.status === status);
  };

  return (
    <div className="board-container">
      <div className="board-header">
        <h2 className="board-title">{board.title}</h2>
        <div className="board-actions">
          <button className="btn-add-task" onClick={onAddTask}>
            + Add New Task
          </button>
          <button className="btn-menu">
            <svg width="5" height="20" viewBox="0 0 5 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="2.5" cy="2.5" r="2.5" fill="#828fa3"/>
              <circle cx="2.5" cy="10" r="2.5" fill="#828fa3"/>
              <circle cx="2.5" cy="17.5" r="2.5" fill="#828fa3"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="board-columns">
        {Object.entries(statusConfig).map(([status, config]) => {
          const tasks = tasksByStatus(status as TaskStatus);
          return (
            <div key={status} className="board-column">
              <div className="column-header">
                <div className="column-indicator" style={{ backgroundColor: config.color }} />
                <h3 className="column-title">
                  {config.label} ({tasks.length})
                </h3>
              </div>
              <div className="column-tasks">
                {tasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Board;
