import React, { useState } from 'react';
import Modal from '../Modal/Modal';
import { createTask } from '../../api/api';
import type { Task } from '../../types';
import { TaskStatus } from '../../types';

type Props = {
  boardId: string | number;
  onClose: () => void;
  onCreated: (task: Task) => void;
};

export const CreateTaskModal: React.FC<Props> = ({ boardId, onClose, onCreated }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>(TaskStatus.TODO);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!title.trim()) e.title = 'Title is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const newTask = await createTask({
        boardTitle: boardId,
        title: title.trim(),
        description: description.trim(),
        status,
      });
      onCreated(newTask);
      onClose();
    } catch (err: any) {
      setErrors({ form: err?.message ?? 'Failed to create task' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal title="Create Task" onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 8 }}>
          <label style={{ display: 'block', marginBottom: 6 }}>Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title"
            style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ddd' }}
          />
          {errors.title && <div style={{ color: 'crimson', marginTop: 6 }}>{errors.title}</div>}
        </div>

        <div style={{ marginBottom: 8 }}>
          <label style={{ display: 'block', marginBottom: 6 }}>Description</label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Task description"
            style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ddd' }}
          />
        </div>

        <div style={{ marginBottom: 8 }}>
          <label style={{ display: 'block', marginBottom: 6 }}>Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as TaskStatus)}
            style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ddd' }}
          >
            <option value={TaskStatus.TODO}>To do</option>
            <option value={TaskStatus.IN_PROGRESS}>In progress</option>
            <option value={TaskStatus.DONE}>Done</option>
          </select>
        </div>

        {errors.form && <div style={{ color: 'crimson', marginBottom: 8 }}>{errors.form}</div>}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <button type="button" onClick={onClose} disabled={submitting} style={{ cursor: 'pointer' }}>
            Cancel
          </button>
          <button type="submit" disabled={submitting} style={{ cursor: 'pointer' }}>
            {submitting ? 'Creating…' : 'Create Task'}
          </button>
        </div>
      </form>
    </Modal>
  );
};