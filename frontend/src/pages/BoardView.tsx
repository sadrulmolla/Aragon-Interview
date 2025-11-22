import React, { useContext, useEffect } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { BoardsContext } from '../context/BoardsContext';
import { TasksContext } from '../context/TasksContext';
import TaskList from '../components/TaskList/TaskList';
import Modal from '../components/Modal/Modal';
import TaskForm from '../components/Form/TaskForm';

const BoardView = () => {
    const { boardId } = useParams();
    const history = useHistory();
    const { boards, fetchBoard } = useContext(BoardsContext);
    const { tasks, fetchTasks } = useContext(TasksContext);
    const [isModalOpen, setModalOpen] = React.useState(false);

    useEffect(() => {
        fetchBoard(boardId);
        fetchTasks(boardId);
    }, [boardId, fetchBoard, fetchTasks]);

    const handleAddTask = () => {
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
    };

    const board = boards.find(b => b.id === boardId);

    if (!board) {
        return <div>Loading...</div>;
    }

    return (
        <div className="board-view">
            <h1>{board.title}</h1>
            <button onClick={handleAddTask}>Add Task</button>
            <TaskList tasks={tasks} />
            {isModalOpen && (
                <Modal onClose={closeModal}>
                    <TaskForm boardId={boardId} onClose={closeModal} />
                </Modal>
            )}
        </div>
    );
};

export default BoardView;