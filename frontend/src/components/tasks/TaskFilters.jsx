import React from 'react';
import { FiSearch, FiFilter, FiX, FiSortAsc, FiSortDesc } from 'react-icons/fi';

const TaskFilters = ({ filters, onFilterChange, onClearFilters }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value });
  };

  const hasActiveFilters = filters.search || filters.status || 
    filters.sortBy !== 'createdAt' || filters.sortOrder !== 'DESC';

  return (
    <div className="glass-effect rounded-2xl p-4 mb-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-[200px]">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              name="search"
              value={filters.search || ''}
              onChange={handleChange}
              className="input-field pl-10"
              placeholder="Search tasks..."
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <FiFilter className="text-gray-400" />
          <select
            name="status"
            value={filters.status || ''}
            onChange={handleChange}
            className="input-field w-auto min-w-[140px]"
          >
            <option value="">All Tasks</option>
            <option value="pending">⏳ Pending</option>
            <option value="completed">✅ Completed</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <select
            name="sortBy"
            value={filters.sortBy || 'createdAt'}
            onChange={handleChange}
            className="input-field w-auto min-w-[130px]"
          >
            <option value="createdAt">📅 Date</option>
            <option value="priority">🏷️ Priority</option>
            <option value="dueDate">📆 Due Date</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onFilterChange({ 
              ...filters, 
              sortOrder: filters.sortOrder === 'DESC' ? 'ASC' : 'DESC' 
            })}
            className="p-2.5 rounded-xl bg-white/50 hover:bg-white transition-colors"
            title={filters.sortOrder === 'DESC' ? 'Descending' : 'Ascending'}
          >
            {filters.sortOrder === 'DESC' ? 
              <FiSortDesc className="text-gray-600" /> : 
              <FiSortAsc className="text-gray-600" />
            }
          </button>
        </div>

        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-1 px-3 py-2 text-sm text-gray-600 hover:text-red-500 transition-colors rounded-xl hover:bg-red-50"
          >
            <FiX />
            Clear
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskFilters;