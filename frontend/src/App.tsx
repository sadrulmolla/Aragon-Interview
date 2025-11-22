import React, { useState } from 'react';
import { Board, Task, TaskStatus } from './types';
import Sidebar from './components/Sidebar/Sidebar';
import BoardComponent from './components/Board/Board';
import './App.css';

// Static sample data
const sampleBoards: Board[] = [
  {
    title: 'Platform Launch',
    description: 'Main project board',
    tasks: [
      {
        id: 1,
        title: 'Build UI for onboarding flow',
        description: 'Create the user onboarding interface',
        status: TaskStatus.TODO,
      },
      {
        id: 2,
        title: 'Build UI for search',
        description: 'Design search functionality',
        status: TaskStatus.TODO,
      },
      {
        id: 3,
        title: 'Design settings and search pages',
        description: 'Create settings page design',
        status: TaskStatus.IN_PROGRESS,
      },
      {
        id: 4,
        title: 'Conduct 5 wireframe tests',
        description: 'Test wireframe designs',
        status: TaskStatus.DONE,
      },
    ],
  },
  {
    title: 'Marketing Plan',
    description: 'Marketing strategy board',
    tasks: [],
  },
];

function App() {
  const [boards] = useState<Board[]>(sampleBoards);
  const [currentBoardTitle, setCurrentBoardTitle] = useState<string | null>(
    sampleBoards[0]?.title || null
  );

  const currentBoard = boards.find((b) => b.title === currentBoardTitle) || null;

  const handleSelectBoard = (title: string) => {
    setCurrentBoardTitle(title);
  };

  const handleCreateBoard = () => {
    alert('Create Board - To be implemented');
  };

  const handleAddTask = () => {
    alert('Add Task - To be implemented');
  };

  return (
    <div className="app">
      <Sidebar
        boards={boards}
        currentBoard={currentBoardTitle}
        onSelectBoard={handleSelectBoard}
        onCreateBoard={handleCreateBoard}
      />

      <main className="main-content">
        <BoardComponent board={currentBoard} onAddTask={handleAddTask} />
      </main>
    </div>
  );
}

export default App;
