import React, { useEffect, useState } from 'react';
import { Board, Task, TaskStatus } from './types';
import Sidebar from './components/Sidebar/Sidebar';
import BoardComponent from './components/Board/Board';
import './App.css';
import { fetchBoards } from './api/api';
import { CreateBoardModal } from './components/Form/CreateBoardModal';
import { CreateTaskModal } from './components/Form/CreateTaskModal';

function App() {
  const [boards, setBoards] = useState<Board[]>([]);
  const [currentBoardTitle, setCurrentBoardTitle] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showCreateTaskModal, setShowCreateTaskModal] = useState(false);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        setLoading(true);
        const data = await fetchBoards();
        if (!mounted) return;
        setBoards(data || []);
        if ((data?.length ?? 0) > 0 && !currentBoardTitle) {
          setCurrentBoardTitle(data[0].title);
        }
      } catch (err: any) {
        if (!mounted) return;
        setError(err?.message ?? 'Failed to load boards');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const handleCreateBoard = () => setShowCreateModal(true);

  const handleBoardCreated = (board: Board) => {
    setBoards((prev) => [...prev, board]);
    setCurrentBoardTitle(board.title);
  };

  const currentBoard = boards.find((b) => b.title === currentBoardTitle) || null;

  const handleSelectBoard = (title: string) => {
    setCurrentBoardTitle(title);
  };

  const handleAddTask = () => {
    if (!currentBoard) {
      alert('Select a board first');
      return;
    }
    setShowCreateTaskModal(true);
  };

  const handleTaskCreated = (task: Task) => {
    setBoards((prev) =>
      prev.map((b) =>
        b.title === currentBoardTitle ? { ...b, tasks: [...(b.tasks || []), task] } : b
      )
    );
  };

  if (loading) return <div className="loading">Loading boards…</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="app">
      <Sidebar
        boards={boards}
        currentBoard={currentBoardTitle}
        onSelectBoard={(t: string) => setCurrentBoardTitle(t)}
        onCreateBoard={handleCreateBoard}
      />

      {showCreateModal && (
        <CreateBoardModal onClose={() => setShowCreateModal(false)} onCreated={handleBoardCreated} />
      )}

      {showCreateTaskModal && currentBoard && (
        <CreateTaskModal
          boardId={currentBoard.title}
          onClose={() => setShowCreateTaskModal(false)}
          onCreated={(t: Task) => {
            handleTaskCreated(t);
            setShowCreateTaskModal(false);
          }}
        />
      )}

      <main className="main-content">
        <BoardComponent board={currentBoard} onAddTask={handleAddTask} />
      </main>
    </div>
  );
}

export default App;
