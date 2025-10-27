import React from 'react';
import { Task, TaskStatus } from '../types';
import PencilIcon from './icons/PencilIcon';
import TrashIcon from './icons/TrashIcon';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const statusColors: { [key in TaskStatus]: string } = {
  [TaskStatus.ToDo]: 'bg-gray-500',
  [TaskStatus.InProgress]: 'bg-blue-500',
  [TaskStatus.Done]: 'bg-green-500',
};

const TaskItem: React.FC<TaskItemProps> = ({ task, onEdit, onDelete }) => {
  const formatTimestamp = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  return (
    <div className="bg-neutral rounded-lg shadow-md p-5 flex flex-col justify-between transition-transform duration-300 hover:scale-105 hover:shadow-accent/30">
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-white break-words">{task.title}</h3>
          <span className={`text-xs font-semibold px-2 py-1 rounded-full text-white ${statusColors[task.status]}`}>
            {task.status}
          </span>
        </div>
        <p className="text-gray-400 break-words">{task.description}</p>
        
        {task.dueDate && (
          <p className="text-sm text-yellow-400 mt-2">
            Due: {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </p>
        )}

        {task.comments && task.comments.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-700">
            <h4 className="text-sm font-semibold text-gray-300 mb-2">Comments</h4>
            <ul className="space-y-2 max-h-28 overflow-y-auto">
              {task.comments.map(comment => (
                <li key={comment.id} className="text-sm bg-base-100/50 p-2 rounded-md">
                  <p className="text-gray-400 break-words">{comment.text}</p>
                  <p className="text-xs text-gray-500 mt-1 text-right">{formatTimestamp(comment.timestamp)}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="flex justify-end items-center mt-4 space-x-2">
        <button
          onClick={() => onEdit(task)}
          className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full transition-colors duration-200"
          aria-label="Edit task"
        >
          <PencilIcon className="h-5 w-5" />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="p-2 text-gray-400 hover:text-error hover:bg-gray-700 rounded-full transition-colors duration-200"
          aria-label="Delete task"
        >
          <TrashIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
