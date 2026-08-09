import React, { useState, useEffect } from 'react';
import { taskService } from '../../services/api';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';
import TaskFilters from './TaskFilters';
import TaskStats from './TaskStats';
import { FiPlus, FiTrash2, FiInbox } from 'react-icons/fi';
import toast from 'react-hot-toast';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    sortBy: 'createdAt',
    sortOrder: 'DESC',
  });

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await taskService.getAll(filters);
      setTasks(response.data.tasks);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filters]);

  const handleCreateTask = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleSaveTask = async (taskData) => {
    try {
      if (editingTask) {
        await taskService.update(editingTask.id, taskData);
        toast.success('Task updated successfully! ✨');
      } else {
        await taskService.create(taskData);
        toast.success('Task created successfully! 🎉');
      }
      setShowForm(false);
      fetchTasks();
    } catch (error) {
      console.error('Error saving task:', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    
    try {
      await taskService.delete(taskId);
      toast.success('Task deleted successfully! 🗑️');
      fetchTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleToggleTask = async (taskId) => {
    try {
      await taskService.toggle(taskId);
      fetchTasks();
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  const handleDeleteCompleted = async () => {
    if (!window.confirm('Are you sure you want to delete all completed tasks?')) return;
    
    try {
      const response = await taskService.deleteCompleted();
      toast.success(response.data.message || 'Completed tasks deleted successfully! 🧹');
      fetchTasks();
    } catch (error) {
      console.error('Error deleting completed tasks:', error);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      status: '',
      sortBy: 'createdAt',
      sortOrder: 'DESC',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <TaskStats />

      <div className="mt-8">
        <TaskFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
        />

        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={handleCreateTask}
              className="btn-primary flex items-center gap-2"
            >
              <FiPlus />
              New Task
            </button>
            <button
              onClick={handleDeleteCompleted}
              className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:text-red-700 bg-red-50/80 hover:bg-red-100/80 rounded-xl transition-all"
            >
              <FiTrash2 />
              Clear Completed
            </button>
          </div>
          <div className="text-sm text-gray-500">
            {tasks.length} task{tasks.length !== 1 ? 's' : ''} found
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="task-card animate-pulse">
                <div className="h-28 bg-gray-200/50 rounded-xl"></div>
              </div>
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-16 glass-effect rounded-3xl">
            <div className="text-7xl mb-4">📋</div>
            <h3 className="text-2xl font-semibold text-gray-600">No tasks found</h3>
            <p className="text-gray-400 mt-2">
              {filters.search || filters.status ? 'Try adjusting your filters' : 'Create your first task!'}
            </p>
            {!filters.search && !filters.status && (
              <button
                onClick={handleCreateTask}
                className="mt-4 btn-primary inline-flex items-center gap-2"
              >
                <FiPlus />
                Create Task
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
                onToggle={handleToggleTask}
              />
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <TaskForm
          task={editingTask}
          onSave={handleSaveTask}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default TaskList;