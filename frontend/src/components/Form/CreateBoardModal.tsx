import React, { useState } from 'react';
import Modal from '../Modal/Modal';
import { createBoard } from '../../api/api';
import type { Board } from '../../types';

type Props = {
  onClose: () => void;
  onCreated: (board: Board) => void;
};

export const CreateBoardModal: React.FC<Props> = ({ onClose, onCreated }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [createdBy, setCreatedBy] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!title.trim()) e.title = 'Title is required';
    if (!createdBy.trim()) e.createdBy = 'Created by (email) is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const newBoard = await createBoard({ title: title.trim(), description: description.trim(), createdBy: createdBy.trim() });
      onCreated(newBoard);
      onClose();
    } catch (err: any) {
      setErrors({ form: err?.message ?? 'Failed to create board' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal title="Create Board" onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 8 }}>
          <label style={{ display: 'block', fontSize: 13, marginBottom: 6 }}>Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ddd' }}
            placeholder="Add board title"
          />
          {errors.title && <div style={{ color: 'crimson', marginTop: 6 }}>{errors.title}</div>}
        </div>

        <div style={{ marginBottom: 8 }}>
          <label style={{ display: 'block', fontSize: 13, marginBottom: 6 }}>Description</label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ddd' }}
            placeholder="Add board description (optional)"
          />
        </div>

        <div style={{ marginBottom: 8 }}>
          <label style={{ display: 'block', fontSize: 13, marginBottom: 6 }}>Created by (email)</label>
          <input
            value={createdBy}
            onChange={(e) => setCreatedBy(e.target.value)}
            style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ddd' }}
            placeholder="Add your email"
          />
          {errors.createdBy && <div style={{ color: 'crimson', marginTop: 6 }}>{errors.createdBy}</div>}
        </div>

        {errors.form && <div style={{ color: 'crimson', marginBottom: 8 }}>{errors.form}</div>}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <button type="button" onClick={onClose} disabled={submitting} style={{ cursor: 'pointer' }}>
            Cancel
          </button>
          <button type="submit" disabled={submitting} style={{ cursor: 'pointer' }}>
            {submitting ? 'Creating…' : 'Create Board'}
          </button>
        </div>
      </form>
    </Modal>
  );
};