import React, { useState, useEffect } from 'react';
import { getTasks } from '../services/api';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');

  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      const response = await getTasks();
      setTasks(response.data);
      setError('');
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError('Failed to load tasks. Ensure the backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const completedCount = tasks.filter(t => t.status === 'Completed').length;
  const pendingCount = tasks.filter(t => t.status === 'Pending').length;
  const progress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const filteredTasks = tasks.filter(task => {
    if (filter === 'All') return true;
    return task.status === filter;
  });

  return (
    <div className="min-h-screen bg-mesh" style={{ background: '#0a0a0f' }}>
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600 rounded-full opacity-10 blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/3 -right-40 w-80 h-80 bg-purple-600 rounded-full opacity-8 blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-blue-600 rounded-full opacity-6 blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Header */}
        <header className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)' }}>
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            <span className="text-indigo-300 text-xs font-semibold tracking-widest uppercase">Task Manager</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-black mb-4 leading-tight text-gradient">
            Stay Organized,<br />Stay Ahead
          </h1>
          <p className="text-slate-400 text-lg max-w-md mx-auto">
            Plan your day, track progress, and crush every goal with ease.
          </p>
        </header>

        {/* Stats Bar */}
        {tasks.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {[
              { label: 'Total Tasks', value: tasks.length, color: 'text-indigo-400', bg: 'rgba(99,102,241,0.12)', border: 'rgba(99,102,241,0.25)' },
              { label: 'Completed', value: completedCount, color: 'text-emerald-400', bg: 'rgba(52,211,153,0.1)', border: 'rgba(52,211,153,0.25)' },
              { label: 'Pending', value: pendingCount, color: 'text-amber-400', bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.25)' },
            ].map(stat => (
              <div key={stat.label} className="glass-card p-5 text-center"
                style={{ background: stat.bg, borderColor: stat.border }}>
                <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-slate-400 text-xs mt-1 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Progress Bar */}
        {tasks.length > 0 && (
          <div className="glass-card p-5 mb-10">
            <div className="flex justify-between items-center mb-3">
              <span className="text-slate-300 text-sm font-semibold">Overall Progress</span>
              <span className="text-indigo-400 text-sm font-bold">{progress}%</span>
            </div>
            <div className="w-full h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.07)' }}>
              <div
                className="h-2 rounded-full transition-all duration-700"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899)',
                  boxShadow: '0 0 12px rgba(99,102,241,0.5)'
                }}
              />
            </div>
          </div>
        )}

        {/* Task Form */}
        <TaskForm onTaskAdded={fetchTasks} />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10 mt-12 bg-white/5 p-2 rounded-2xl w-fit mx-auto border border-white/10 backdrop-blur-sm">
          {['All', 'Pending', 'Completed'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${filter === tab
                ? 'text-white shadow-lg'
                : 'text-slate-400 hover:text-slate-200'
                }`}
              style={filter === tab ? {
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                boxShadow: '0 4px 15px rgba(99,102,241,0.35)',
              } : {
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {tab}
              {tab === 'All' && tasks.length > 0 && (
                <span className="ml-2 px-1.5 py-0.5 text-xs rounded-full"
                  style={{ background: 'rgba(255,255,255,0.15)' }}>
                  {tasks.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tasks Section */}
        <div>
          {error && (
            <div className="glass-card p-4 mb-6 flex items-center gap-3"
              style={{ background: 'rgba(239,68,68,0.08)', borderColor: 'rgba(239,68,68,0.25)' }}>
              <svg className="w-5 h-5 text-red-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <div className="relative">
                <div className="w-14 h-14 rounded-full border-2 border-transparent animate-spin"
                  style={{ borderTopColor: '#6366f1', borderRightColor: '#8b5cf6' }} />
                <div className="absolute inset-2 rounded-full blur-sm"
                  style={{ background: 'rgba(99,102,241,0.2)' }} />
              </div>
              <p className="text-slate-500 text-sm">Loading your tasks...</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="glass-card text-center py-20 px-8">
              <div className="animate-float inline-block mb-6">
                <div className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center"
                  style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.25)' }}>
                  <svg className="w-10 h-10 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-200 mb-2">
                {filter === 'All' ? 'No tasks yet' : `No ${filter.toLowerCase()} tasks`}
              </h3>
              <p className="text-slate-500 text-sm">
                {filter === 'All' ? 'Create your first task above to get started.' : `Switch to "All" to see all your tasks.`}
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
              {filteredTasks.map((task, i) => (
                <div key={task._id} className="task-enter" style={{ animationDelay: `${i * 60}ms` }}>
                  <TaskCard task={task} onTaskUpdate={fetchTasks} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center">
          <p className="text-slate-600 text-xs">
            Built with ❤️ — Simple Task Manager
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;
