import React, { useState } from 'react';
import { updateTask, deleteTask } from '../services/api';

const TaskCard = ({ task, onTaskUpdate }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || '');
  const [editStartDate, setEditStartDate] = useState(task.startDate ? new Date(task.startDate).toISOString().slice(0, 16) : '');
  const [editEndDate, setEditEndDate] = useState(task.endDate ? new Date(task.endDate).toISOString().slice(0, 16) : '');

  const handleToggleStatus = async () => {
    try {
      setIsUpdating(true);
      const newStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
      await updateTask(task._id, { ...task, status: newStatus });
      onTaskUpdate();
    } catch (error) {
      console.error('Error updating task status', error);
      alert('Failed to update task status');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleSaveEdit = async () => {
    if (!editTitle.trim()) return;
    try {
      setIsUpdating(true);
      await updateTask(task._id, {
        ...task,
        title: editTitle,
        description: editDescription,
        startDate: editStartDate || null,
        endDate: editEndDate || null
      });
      setIsEditing(false);
      onTaskUpdate();
    } catch (error) {
      console.error('Error updating task details', error);
      alert('Failed to update task details');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancelEdit = () => {
    setEditTitle(task.title);
    setEditDescription(task.description || '');
    setEditStartDate(task.startDate ? new Date(task.startDate).toISOString().slice(0, 16) : '');
    setEditEndDate(task.endDate ? new Date(task.endDate).toISOString().slice(0, 16) : '');
    setIsEditing(false);
  };

  const handleDelete = async () => {
    try {
      setIsUpdating(true);
      await deleteTask(task._id);
      onTaskUpdate();
    } catch (error) {
      console.error('Error deleting task', error);
      alert('Failed to delete task');
    } finally {
      setIsUpdating(false);
    }
  };

  const isCompleted = task.status === 'Completed';

  return (
    <div
      className="glass-card p-5 flex flex-col gap-4 h-full relative overflow-hidden"
      style={{
        borderColor: isCompleted ? 'rgba(52,211,153,0.25)' : 'rgba(99,102,241,0.2)',
        background: isCompleted
          ? 'rgba(52,211,153,0.05)'
          : 'rgba(255,255,255,0.04)',
      }}
    >
      {/* Accent top bar */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl"
        style={{
          background: isCompleted
            ? 'linear-gradient(90deg, #34d399, #10b981)'
            : 'linear-gradient(90deg, #6366f1, #8b5cf6)',
        }}
      />

      {/* Header */}
      <div className="flex items-start justify-between gap-3 pt-1">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          {/* Checkbox-style toggle */}
          <button
            onClick={handleToggleStatus}
            disabled={isUpdating}
            className="mt-0.5 shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200"
            style={{
              borderColor: isCompleted ? '#34d399' : 'rgba(99,102,241,0.5)',
              background: isCompleted ? 'rgba(52,211,153,0.2)' : 'transparent',
            }}
            title={`Mark as ${isCompleted ? 'Pending' : 'Completed'}`}
          >
            {isCompleted && (
              <svg className="w-3 h-3 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>

          {isEditing ? (
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="input-field py-1 px-2 text-base font-semibold"
              autoFocus
            />
          ) : (
            <h3
              className={`text-base font-semibold leading-snug transition-all ${isCompleted ? 'line-through text-slate-500' : 'text-slate-100'
                }`}
              onDoubleClick={() => !isCompleted && setIsEditing(true)}
            >
              {task.title}
            </h3>
          )}
        </div>

        {/* Status Badge */}
        <span
          className="shrink-0 px-2.5 py-1 text-xs font-bold rounded-full uppercase tracking-wider"
          style={isCompleted ? {
            background: 'rgba(52,211,153,0.15)',
            color: '#34d399',
            border: '1px solid rgba(52,211,153,0.25)',
          } : {
            background: 'rgba(251,191,36,0.12)',
            color: '#fbbf24',
            border: '1px solid rgba(251,191,36,0.25)',
          }}
        >
          {isCompleted ? '✓ Done' : '● Pending'}
        </span>
      </div>

      {/* Description & Dates */}
      {isEditing ? (
        <div className="pl-8 space-y-3 w-[calc(100%-1rem)]">
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="input-field py-1 px-2 text-sm resize-none"
            rows="2"
            placeholder="Add description..."
          />
          <div className="grid grid-cols-2 gap-3 pb-2 border-b border-white/5">
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1 uppercase tracking-wider">Start</label>
              <input
                type="datetime-local"
                value={editStartDate}
                onChange={(e) => setEditStartDate(e.target.value)}
                className="input-field py-1 px-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1 uppercase tracking-wider">End</label>
              <input
                type="datetime-local"
                value={editEndDate}
                onChange={(e) => setEditEndDate(e.target.value)}
                className="input-field py-1 px-2 text-xs"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="pl-8 flex flex-col gap-2">
          {task.description && (
            <p className={`text-sm leading-relaxed ${isCompleted ? 'line-through text-slate-600' : 'text-slate-400'}`}>
              {task.description}
            </p>
          )}

          {(task.startDate || task.endDate) && (
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-xs">
              {task.startDate && (
                <div className="flex items-center gap-1.5 text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Start: {new Date(task.startDate).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</span>
                </div>
              )}
              {task.endDate && (
                <div className="flex items-center gap-1.5 text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>End: {new Date(task.endDate).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 mt-auto pl-8"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-slate-600 text-xs">
            {new Date(task.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
        </div>

        <div className="flex gap-2 sm:gap-4 flex-wrap justify-end">
          {isEditing ? (
            <>
              <button
                onClick={handleCancelEdit}
                disabled={isUpdating}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  color: '#94a3b8',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                disabled={isUpdating || !editTitle.trim()}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200"
                style={{
                  background: 'rgba(99,102,241,0.15)',
                  color: '#818cf8',
                  border: '1px solid rgba(99,102,241,0.3)',
                }}
              >
                {isUpdating ? 'Saving...' : 'Save'}
              </button>
            </>
          ) : (
            <>
              {/* Toggle Button */}
              <button
                onClick={handleToggleStatus}
                disabled={isUpdating}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200"
                style={isCompleted ? {
                  background: 'rgba(251,191,36,0.1)',
                  color: '#fbbf24',
                  border: '1px solid rgba(251,191,36,0.2)',
                } : {
                  background: 'rgba(52,211,153,0.1)',
                  color: '#34d399',
                  border: '1px solid rgba(52,211,153,0.2)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = isCompleted
                    ? '0 4px 15px rgba(251,191,36,0.2)'
                    : '0 4px 15px rgba(52,211,153,0.2)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = '';
                  e.currentTarget.style.boxShadow = '';
                }}
              >
                {isUpdating ? '...' : isCompleted ? '↩ Undo' : '✓ Complete'}
              </button>

              {/* Edit Button */}
              {!isCompleted && (
                <button
                  onClick={() => setIsEditing(true)}
                  disabled={isUpdating}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200"
                  style={{
                    background: 'rgba(139,92,246,0.1)',
                    color: '#c084fc',
                    border: '1px solid rgba(139,92,246,0.2)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-1px)';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(139,92,246,0.2)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = '';
                    e.currentTarget.style.boxShadow = '';
                  }}
                >
                  ✎ Edit
                </button>
              )}

              {/* Delete Button */}
              <button
                onClick={handleDelete}
                disabled={isUpdating}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200"
                style={{
                  background: 'rgba(239,68,68,0.08)',
                  color: '#f87171',
                  border: '1px solid rgba(239,68,68,0.2)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(239,68,68,0.2)';
                  e.currentTarget.style.background = 'rgba(239,68,68,0.15)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = '';
                  e.currentTarget.style.boxShadow = '';
                  e.currentTarget.style.background = 'rgba(239,68,68,0.08)';
                }}
              >
                {isUpdating ? '...' : '🗑 Delete'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
