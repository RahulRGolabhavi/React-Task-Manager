import React from 'react';
import { SortBy, SortOrder } from '../types';
import ArrowUpIcon from './icons/ArrowUpIcon';
import ArrowDownIcon from './icons/ArrowDownIcon';

interface SortControlsProps {
  sortBy: SortBy;
  sortOrder: SortOrder;
  onSortChange: (sortBy: SortBy, sortOrder: SortOrder) => void;
}

const SortControls: React.FC<SortControlsProps> = ({ sortBy, sortOrder, onSortChange }) => {
  
  const handleSortByChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSortChange(e.target.value as SortBy, sortOrder);
  };

  const handleSortOrderToggle = () => {
    onSortChange(sortBy, sortOrder === 'asc' ? 'desc' : 'asc');
  };

  return (
    <div className="flex justify-end items-center gap-4 mb-6">
      <div className="flex items-center gap-2">
        <label htmlFor="sort-by" className="text-sm font-medium text-gray-300">Sort by:</label>
        <select
          id="sort-by"
          value={sortBy}
          onChange={handleSortByChange}
          className="bg-neutral border-gray-600 rounded-md shadow-sm focus:ring-accent focus:border-accent text-white text-sm px-3 py-1.5"
        >
          <option value="createdAt">Creation Date</option>
          <option value="title">Title</option>
          <option value="dueDate">Due Date</option>
        </select>
      </div>
      <button
        onClick={handleSortOrderToggle}
        className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full transition-colors duration-200"
        aria-label={`Sort in ${sortOrder === 'asc' ? 'descending' : 'ascending'} order`}
      >
        {sortOrder === 'asc' ? <ArrowUpIcon className="h-5 w-5" /> : <ArrowDownIcon className="h-5 w-5" />}
      </button>
    </div>
  );
};

export default SortControls;
