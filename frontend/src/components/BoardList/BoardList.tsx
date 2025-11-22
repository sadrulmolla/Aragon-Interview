import React from 'react';
import BoardCard from '../BoardCard/BoardCard';
import { useBoards } from '../../hooks/useBoards';

const BoardList: React.FC = () => {
    const { boards, deleteBoard } = useBoards();

    return (
        <div className="board-list">
            {boards.length === 0 ? (
                <p>No boards available. Please create a new board.</p>
            ) : (
                boards.map(board => (
                    <BoardCard 
                        key={board.id} 
                        board={board} 
                        onDelete={() => deleteBoard(board.id)} 
                    />
                ))
            )}
        </div>
    );
};

export default BoardList;