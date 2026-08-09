import React from 'react';
import { format, formatDistanceToNow } from 'date-fns';
import { 
  FiEdit2, 
  FiTrash2, 
  FiCheckCircle, 
  FiCircle,
  FiCalendar,
  FiFlag,
  FiClock
} from 'react-icons/fi';

const priorityColors = {
  High: 'bg-red-100 text-red-700 border-red-200',
  Medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  Low: 'bg-green-100 text-green-700 border-green-200',
};

const priorityIcons = {
  High: <FiFlag className="text-red-500" />,
  Medium: <FiFlag className="text-yellow-500" />,
  Low: <FiFlag className="text-green-500" />,
};

const TaskCard = ({ task, onEdit, onDelete, onToggle }) => {
  const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date();
  const dueDate = task.dueDate ? new Date(task.dueDate) : null;
  const isToday = dueDate && new Date().toDateString() === dueDate.toDateString();

  return (
    <div className={`task-card ${task.completed ? 'opacity-75' : ''} ${task.priority.toLowerCase()} animate-slide-up`}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onToggle(task.id)}
              className="text-2xl text-gray-400 hover:text-indigo-500 transition-colors flex-shrink-0"
            >
              {task.completed ? (
                <FiCheckCircle className="text-green-500" />
              ) : (
                <FiCircle />
              )}
            </button>
            <div className="min-w-0">
              <h3 className={`text-lg font-semibold truncate ${task.completed ? 'line-through text-gray-400' : ''}`}>
                {task.title}
              </h3>
              {task.description && (
                <p className={`text-sm mt-1 line-clamp-2 ${task.completed ? 'text-gray-400' : 'text-gray-600'}`}>
                  {task.description}
                </p>
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-1 ml-4 flex-shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="p-2 text-gray-400 hover:text-indigo-500 transition-colors rounded-xl hover:bg-indigo-50"
          >
            <FiEdit2 />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-gray-400 hover:text-red-500 transition-colors rounded-xl hover:bg-red-50"
          >
            <FiTrash2 />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-gray-100/50">
        <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full border ${priorityColors[task.priority]}`}>
          {priorityIcons[task.priority]}
          {task.priority}
        </span>
        
        {dueDate && (
          <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
            isOverdue ? 'bg-red-100 text-red-700' :
            isToday ? 'bg-orange-100 text-orange-700' :
            'bg-gray-100 text-gray-600'
          }`}>
            <FiCalendar />
            {format(dueDate, 'MMM d, yyyy')}
            {isOverdue && ' ⚠️ Overdue'}
            {isToday && ' 📅 Today'}
          </span>
        )}
        
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
          task.completed ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
        }`}>
          {task.completed ? '✅ Completed' : '⏳ Pending'}
        </span>

        <span className="text-xs text-gray-400 ml-auto">
          {formatDistanceToNow(new Date(task.createdAt), { addSuffix: true })}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;