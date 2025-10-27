import React, { useState, useEffect } from 'react';
import { Task, TaskStatus } from '../types';
import Button from './Button';

interface TaskFormProps {
  onSubmit: (taskData: Omit<Task, 'id' | 'comments' | 'createdAt'>, newComment?: string) => void;
  onCancel: () => void;
  initialData?: Task | null;
}

const TaskForm: React.FC<TaskFormProps> = ({ onSubmit, onCancel, initialData }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>(TaskStatus.ToDo);
  const [newComment, setNewComment] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description);
      setStatus(initialData.status);
      setDueDate(initialData.dueDate ? initialData.dueDate.split('T')[0] : '');
    } else {
      setTitle('');
      setDescription('');
      setStatus(TaskStatus.ToDo);
      setDueDate('');
    }
    setNewComment(''); // Always clear comment field
    setError('');
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }
    setError('');
    onSubmit({ title, description, status, dueDate: dueDate || undefined }, newComment.trim() || undefined);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-white mb-4">
        {initialData ? 'Edit Task' : 'Add New Task'}
      </h2>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-300">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 block w-full bg-neutral border-gray-600 rounded-md shadow-sm focus:ring-accent focus:border-accent text-white"
          required
        />
      </div>
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-300">
          Description
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="mt-1 block w-full bg-neutral border-gray-600 rounded-md shadow-sm focus:ring-accent focus:border-accent text-white"
        />
      </div>
      <div>
        <label htmlFor="status" className="block text-sm font-medium text-gray-300">
          Status
        </label>
        <select
          id="status"
          value={status}
          onChange={(e) => setStatus(e.target.value as TaskStatus)}
          className="mt-1 block w-full bg-neutral border-gray-600 rounded-md shadow-sm focus:ring-accent focus:border-accent text-white"
        >
          {Object.values(TaskStatus).map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="dueDate" className="block text-sm font-medium text-gray-300">
          Due Date (optional)
        </label>
        <input
          id="dueDate"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="mt-1 block w-full bg-neutral border-gray-600 rounded-md shadow-sm focus:ring-accent focus:border-accent text-white"
        />
      </div>
      <div>
        <label htmlFor="comment" className="block text-sm font-medium text-gray-300">
          Add a comment (optional)
        </label>
        <textarea
          id="comment"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          rows={3}
          className="mt-1 block w-full bg-neutral border-gray-600 rounded-md shadow-sm focus:ring-accent focus:border-accent text-white"
          placeholder="Add a note or update..."
        />
      </div>
      <div className="flex justify-end space-x-4">
        <Button type="button" onClick={onCancel} variant="secondary">
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {initialData ? 'Save Changes' : 'Create Task'}
        </Button>
      </div>
    </form>
  );
};

export default TaskForm;
