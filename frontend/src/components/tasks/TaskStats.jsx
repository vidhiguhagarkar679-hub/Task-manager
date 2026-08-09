import React, { useEffect, useState } from 'react';
import { taskService } from '../../services/api';
import { 
  FiCheckCircle, 
  FiClock, 
  FiAlertCircle, 
  FiList,
  FiRefreshCw,
  FiTrendingUp
} from 'react-icons/fi';

const StatCard = ({ icon: Icon, label, value, color, bgColor, trend }) => (
  <div className="stat-card group">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-600">{label}</p>
        <p className="text-3xl font-bold gradient-text mt-1">{value}</p>
        {trend !== undefined && (
          <p className={`text-xs mt-1 ${trend >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}% from last week
          </p>
        )}
      </div>
      <div className={`${bgColor} p-3 rounded-2xl group-hover:scale-110 transition-transform`}>
        <Icon className={`text-2xl ${color}`} />
      </div>
    </div>
  </div>
);

const TaskStats = () => {
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    overdue: 0,
  });
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await taskService.getStats();
      setStats(response.data.stats);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="stat-card animate-pulse">
            <div className="h-24 bg-gray-200/50 rounded-xl"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FiTrendingUp className="text-2xl text-indigo-500" />
          <h2 className="text-2xl font-bold gradient-text">Dashboard Overview</h2>
        </div>
        <button
          onClick={fetchStats}
          className="flex items-center gap-2 px-4 py-2 text-sm bg-white/50 hover:bg-white rounded-xl transition-all hover:shadow-md"
        >
          <FiRefreshCw className="text-gray-600" />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={FiList}
          label="Total Tasks"
          value={stats.total}
          color="text-indigo-600"
          bgColor="bg-indigo-100"
        />
        <StatCard
          icon={FiCheckCircle}
          label="Completed"
          value={stats.completed}
          color="text-green-600"
          bgColor="bg-green-100"
        />
        <StatCard
          icon={FiClock}
          label="Pending"
          value={stats.pending}
          color="text-yellow-600"
          bgColor="bg-yellow-100"
        />
        <StatCard
          icon={FiAlertCircle}
          label="Overdue"
          value={stats.overdue}
          color="text-red-600"
          bgColor="bg-red-100"
        />
      </div>
    </div>
  );
};

export default TaskStats;