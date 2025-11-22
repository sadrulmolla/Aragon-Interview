import React, { useState } from 'react';
import { useFormValidation } from '../../hooks/useFormValidation';
import { Board } from '../../types';
import './Form.css';

interface BoardFormProps {
  onSubmit: (board: Board) => void;
  initialData?: Board;
}

const BoardForm: React.FC<BoardFormProps> = ({ onSubmit, initialData }) => {
  const [title, setTitle] = useState(initialData ? initialData.title : '');
  const { errors, validate } = useFormValidation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate(title)) {
      onSubmit({ title });
      setTitle('');
    }
  };

  return (
    <form className="board-form" onSubmit={handleSubmit}>
      <h2>{initialData ? 'Edit Board' : 'Create Board'}</h2>
      <div className="form-group">
        <label htmlFor="board-title">Board Title</label>
        <input
          type="text"
          id="board-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        {errors.title && <span className="error">{errors.title}</span>}
      </div>
      <button type="submit" className="submit-button">
        {initialData ? 'Update Board' : 'Create Board'}
      </button>
    </form>
  );
};

export default BoardForm;