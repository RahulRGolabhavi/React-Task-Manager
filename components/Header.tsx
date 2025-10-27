
import React from 'react';
import Button from './Button';
import PlusIcon from './icons/PlusIcon';

interface HeaderProps {
  onAddTask: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAddTask }) => {
  return (
    <header className="bg-neutral/50 backdrop-blur-sm sticky top-0 z-10 shadow-lg">
      <div className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          Task Manager
        </h1>
        <Button onClick={onAddTask} variant="primary">
          <PlusIcon className="h-5 w-5 mr-2" />
          Add New Task
        </Button>
      </div>
    </header>
  );
};

export default Header;
