import React from 'react';
import './Sidebar.css';

interface SidebarProps {
  boards: Array<{ title: string }>;
  currentBoard: string | null;
  onSelectBoard: (title: string) => void;
  onCreateBoard: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  boards,
  currentBoard,
  onSelectBoard,
  onCreateBoard,
}) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="logo">III kanban</h1>
      </div>
      
      <div className="sidebar-content">
        <p className="sidebar-label">ALL BOARDS ({boards.length})</p>
        <nav className="board-list">
          {boards.map((board) => (
            <button
              key={board.title}
              className={`board-item ${currentBoard === board.title ? 'active' : ''}`}
              onClick={() => onSelectBoard(board.title)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0.5 0.5H5.5L3.5 3H0.5V0.5Z" fill="currentColor"/>
                <path d="M0.5 5H3.5L5.5 2.5H0.5V5Z" fill="currentColor"/>
                <path d="M0.5 7H3.5L5.5 4.5H0.5V7Z" fill="currentColor"/>
                <path d="M0.5 9H3.5L5.5 6.5H0.5V9Z" fill="currentColor"/>
                <path d="M0.5 11H3.5L5.5 8.5H0.5V11Z" fill="currentColor"/>
                <path d="M0.5 13H3.5L5.5 10.5H0.5V13Z" fill="currentColor"/>
                <path d="M0.5 15.5H5.5L3.5 13H0.5V15.5Z" fill="currentColor"/>
              </svg>
              <span>{board.title}</span>
            </button>
          ))}
          <button className="board-item create-board" onClick={onCreateBoard}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0.5 8H15.5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M8 0.5V15.5" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
            <span>+ Create New Board</span>
          </button>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
