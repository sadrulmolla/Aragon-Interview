import React, { createContext, useContext, useState, useEffect } from 'react';
import { Board } from '../types';

interface BoardsContextType {
  boards: Board[];
  addBoard: (board: Board) => void;
  updateBoard: (id: string, updatedBoard: Board) => void;
  deleteBoard: (id: string) => void;
}

const BoardsContext = createContext<BoardsContextType | undefined>(undefined);

export const BoardsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [boards, setBoards] = useState<Board[]>(() => {
    const savedBoards = localStorage.getItem('boards');
    return savedBoards ? JSON.parse(savedBoards) : [];
  });

  useEffect(() => {
    localStorage.setItem('boards', JSON.stringify(boards));
  }, [boards]);

  const addBoard = (board: Board) => {
    setBoards((prevBoards) => [...prevBoards, board]);
  };

  const updateBoard = (id: string, updatedBoard: Board) => {
    setBoards((prevBoards) =>
      prevBoards.map((board) => (board.title === id ? updatedBoard : board))
    );
  };

  const deleteBoard = (id: string) => {
    setBoards((prevBoards) => prevBoards.filter((board) => board.title !== id));
  };

  return (
    <BoardsContext.Provider value={{ boards, addBoard, updateBoard, deleteBoard }}>
      {children}
    </BoardsContext.Provider>
  );
};

export const useBoards = () => {
  const context = useContext(BoardsContext);
  if (!context) {
    throw new Error('useBoards must be used within a BoardsProvider');
  }
  return context;
};