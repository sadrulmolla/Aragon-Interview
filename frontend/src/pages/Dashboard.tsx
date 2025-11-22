import React, { useContext } from 'react';
import { BoardsContext } from '../context/BoardsContext';
import { BoardList } from '../components/BoardList';
import { Modal } from '../components/Modal';
import { BoardForm } from '../components/Form/BoardForm';

const Dashboard: React.FC = () => {
    const { boards, addBoard } = useContext(BoardsContext);
    const [isModalOpen, setModalOpen] = React.useState(false);

    const handleAddBoard = (newBoard: { title: string }) => {
        addBoard(newBoard);
        setModalOpen(false);
    };

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h1>Boards</h1>
                <button onClick={() => setModalOpen(true)} className="add-board-button">
                    Add Board
                </button>
            </header>
            <BoardList boards={boards} />
            {isModalOpen && (
                <Modal onClose={() => setModalOpen(false)}>
                    <BoardForm onSubmit={handleAddBoard} />
                </Modal>
            )}
        </div>
    );
};

export default Dashboard;