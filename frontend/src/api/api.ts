import axios from 'axios';

const API_URL = 'http://localhost:3000'; // Adjust the URL as needed

// Boards API
export const fetchBoards = async () => {
    const response = await axios.get(`${API_URL}/boards`);
    return response.data;
};

export const createBoard = async (boardData) => {
    const response = await axios.post(`${API_URL}/boards`, boardData);
    return response.data;
};

export const updateBoard = async (boardId, boardData) => {
    const response = await axios.put(`${API_URL}/boards/${boardId}`, boardData);
    return response.data;
};

export const deleteBoard = async (boardId) => {
    await axios.delete(`${API_URL}/boards/${boardId}`);
};

// Tasks API
export const fetchTasks = async (boardId) => {
    const response = await axios.get(`${API_URL}/boards/${boardId}/tasks`);
    return response.data;
};

export const createTask = async (boardId, taskData) => {
    const response = await axios.post(`${API_URL}/boards/${boardId}/tasks`, taskData);
    return response.data;
};

export const updateTask = async (boardId, taskId, taskData) => {
    const response = await axios.put(`${API_URL}/boards/${boardId}/tasks/${taskId}`, taskData);
    return response.data;
};

export const deleteTask = async (boardId, taskId) => {
    await axios.delete(`${API_URL}/boards/${boardId}/tasks/${taskId}`);
};