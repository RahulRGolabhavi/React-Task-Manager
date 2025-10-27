import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Task, SortBy, SortOrder } from './types';
import * as taskService from './services/taskService';
import Header from './components/Header';
import TaskList from './components/TaskList';
import Modal from './components/Modal';
import TaskForm from './components/TaskForm';
import Spinner from './components/Spinner';
import SortControls from './components/SortControls';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const [sortBy, setSortBy] = useState<SortBy>('createdAt');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const fetchTasks = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const fetchedTasks = await taskService.getTasks();
      setTasks(fetchedTasks);
    } catch (err) {
      setError('Failed to fetch tasks. Please try again later.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleOpenModal = (task: Task | null = null) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleSaveTask = async (taskData: Omit<Task, 'id' | 'comments' | 'createdAt'>, newComment?: string) => {
    try {
      let savedTask: Task;
      if (editingTask) {
        savedTask = await taskService.updateTask(editingTask.id, taskData);
      } else {
        savedTask = await taskService.createTask(taskData);
      }

      if (newComment) {
        await taskService.addComment(savedTask.id, newComment);
      }
      
      handleCloseModal();
      fetchTasks(); // Refetch tasks to show the latest data
    } catch (err) {
      setError('Failed to save task.');
      console.error(err);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    setError(null);
    try {
      await taskService.deleteTask(taskId);
      // On success, filter the task out of the current state.
      setTasks(currentTasks => currentTasks.filter(task => task.id !== taskId));
    } catch (err) {
      // If the delete operation fails, show an error.
      setError('Failed to delete task. Please try again.');
      console.error(err);
    }
  };

  const handleSortChange = (newSortBy: SortBy, newSortOrder: SortOrder) => {
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
  };

  const sortedTasks = useMemo(() => {
    const tasksToSort = [...tasks];
    tasksToSort.sort((a, b) => {
      const dir = sortOrder === 'asc' ? 1 : -1;

      if (sortBy === 'dueDate') {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1; // Tasks without due date go to the end
        if (!b.dueDate) return -1;

        return (new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()) * dir;
      }
      
      if (sortBy === 'createdAt') {
        return (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) * dir;
      }
      
      // sortBy === 'title'
      return a.title.localeCompare(b.title) * dir;
    });
    return tasksToSort;
  }, [tasks, sortBy, sortOrder]);

  return (
    <div className="min-h-screen bg-base-100 text-white font-sans">
      <Header onAddTask={() => handleOpenModal()} />
      <main className="container mx-auto p-4 md:p-8">
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Spinner />
          </div>
        ) : error ? (
          <div className="text-center text-error bg-red-900/50 p-4 rounded-lg">
            <p>{error}</p>
          </div>
        ) : (
          <>
            <SortControls sortBy={sortBy} sortOrder={sortOrder} onSortChange={handleSortChange} />
            <TaskList tasks={sortedTasks} onEdit={handleOpenModal} onDelete={handleDeleteTask} />
          </>
        )}
      </main>
      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        <TaskForm
          onSubmit={handleSaveTask}
          onCancel={handleCloseModal}
          initialData={editingTask}
        />
      </Modal>
    </div>
  );
};

export default App;