import React from 'react';
import './BoardCard.css';

interface BoardCardProps {
    title: string;
    onEdit: () => void;
    onDelete: () => void;
}

const BoardCard: React.FC<BoardCardProps> = ({ title, onEdit, onDelete }) => {
    return (
        <div className="board-card">
            <h3 className="board-title">{title}</h3>
            <div className="board-actions">
                <button className="edit-button" onClick={onEdit}>
                    Edit
                </button>
                <button className="delete-button" onClick={onDelete}>
                    Delete
                </button>
            </div>
        </div>
    );
};

export default BoardCard;