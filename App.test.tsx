// Fix: Import `jest-dom` to extend Jest's `expect` with custom matchers for DOM nodes.
// This is the primary fix for the "Property 'toBeInTheDocument' does not exist" TypeScript error.
import '@testing-library/jest-dom';
import React from 'react';
import { render, screen } from '@testing-library/react';
// Fix: To resolve the 'Cannot find name 'expect'' error, `expect` must be imported from `@jest/globals`.
// The `import '@testing-library/jest-dom'` statement extends the `expect` object with DOM matchers, but does not provide it.
import { describe, it, jest, expect } from '@jest/globals';
import App from './App';
import * as taskService from './services/taskService';
// Fix: Import `Task` and `TaskStatus` types to ensure mock data is type-safe, preventing runtime errors.
import { Task, TaskStatus } from './types';

// Mock the entire taskService module. This is a clean and robust way to isolate
// the component from its services, as opposed to using a mock factory.
jest.mock('./services/taskService');

describe('App component', () => {
  it('renders the header with the title "Task Manager"', () => {
    // The App component fetches tasks on mount, so we mock the service call.
    jest.mocked(taskService.getTasks).mockResolvedValue([]);
    render(<App />);
    const headerElement = screen.getByText(/Task Manager/i);
    expect(headerElement).toBeInTheDocument();
  });

  it('displays "No tasks yet!" message when the task list is empty after loading', async () => {
    // Mock getTasks to return an empty array for this test case.
    jest.mocked(taskService.getTasks).mockResolvedValue([]);
    render(<App />);
    
    // Use `findByText` to wait for the async `fetchTasks` operation to complete.
    const noTasksMessage = await screen.findByText(/No tasks yet!/i);
    expect(noTasksMessage).toBeInTheDocument();

    // Also assert that the loading spinner is gone.
    expect(screen.queryByTestId('spinner')).not.toBeInTheDocument();
  });

  it('displays a list of tasks when getTasks returns data', async () => {
    // Fix: Define mock data that conforms to the `Task` interface for type safety.
    const mockTasks: Task[] = [
      { id: '1', title: 'Test Task 1', description: 'Description 1', status: TaskStatus.ToDo, comments: [], createdAt: new Date().toISOString() },
      { id: '2', title: 'Test Task 2', description: 'Description 2', status: TaskStatus.InProgress, comments: [], createdAt: new Date().toISOString() },
    ];
    
    // Fix: Use `jest.mocked()` to create a type-safe mock of the `getTasks` function.
    jest.mocked(taskService.getTasks).mockResolvedValueOnce(mockTasks);

    render(<App />);

    // Wait for both tasks to be rendered on the screen.
    expect(await screen.findByText('Test Task 1')).toBeInTheDocument();
    expect(await screen.findByText('Test Task 2')).toBeInTheDocument();
  });
});