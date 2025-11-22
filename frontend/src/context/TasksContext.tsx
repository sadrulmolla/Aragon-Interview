import React, { createContext, useContext, useState, useEffect } from 'react';
import { Task } from '../types';
import { fetchTasks, createTask, updateTask, deleteTask } from '../api/api';

interface TasksContextType {
  tasks: Task[];
  addTask: (task: Task) => void;
  editTask: (task: Task) => void;
  removeTask: (id: string) => void;
  loadTasks: () => void;
}

const TasksContext = createContext<TasksContextType | undefined>(undefined);

export const TasksProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const loadTasks = async () => {
    const fetchedTasks = await fetchTasks();
    setTasks(fetchedTasks);
  };

  const addTask = async (task: Task) => {
    const newTask = await createTask(task);
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const editTask = async (task: Task) => {
    const updatedTask = await updateTask(task);
    setTasks((prevTasks) =>
      prevTasks.map((t) => (t.id === updatedTask.id ? updatedTask : t))
    );
  };

  const removeTask = async (id: string) => {
    await deleteTask(id);
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <TasksContext.Provider value={{ tasks, addTask, editTask, removeTask, loadTasks }}>
      {children}
    </TasksContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasks must be used within a TasksProvider');
  }
  return context;
};