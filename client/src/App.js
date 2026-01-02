import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Trash2, Plus, LogOut, User, Lock, Mail } from 'lucide-react';

import {
  register as apiRegister,
  login as apiLogin,
  logout as apiLogout,
  listTasks,
  createTask,
  updateTask,
  deleteTask
} from './api';

export default function App() {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function refreshTasks() {
    try {
      const list = await listTasks();
      setTasks(list);
    } catch (err) {
      // If cookie/JWT isn't present, backend returns 401.
      setIsAuthenticated(false);
    }
  }

  useEffect(() => {
    refreshTasks().catch(() => {});
  }, []);

  async function handleAuthSubmit(e) {
    if (e) e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);
    try {
      if (mode === 'register') {
        await apiRegister(email, password);
        setMessage('Registered successfully! You can now login.');
        setMode('login');
        setPassword('');
      } else {
        await apiLogin(email, password);
        setMessage('Logged in successfully!');
        setIsAuthenticated(true);
        await refreshTasks();
      }
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    setMessage('');
    setError('');
    try {
      await apiLogout();
      setTasks([]);
      setIsAuthenticated(false);
      setMessage('Logged out successfully.');
      setEmail('');
      setPassword('');
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    }
  }

  async function handleCreateTask(e) {
    if (e) e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    setMessage('');
    setError('');
    setLoading(true);
    try {
      await createTask({ title, description, status });
      await refreshTasks();
      setTitle('');
      setDescription('');
      setStatus('pending');
      setMessage('Task created successfully!');
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleToggleDone(task) {
    setMessage('');
    setError('');
    try {
      const nextStatus = task.status === 'done' ? 'pending' : 'done';
      await updateTask(task.id, { status: nextStatus });
      await refreshTasks();
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    }
  }

  async function handleDelete(task) {
    setMessage('');
    setError('');
    try {
      await deleteTask(task.id);
      await refreshTasks();
      setMessage('Task deleted successfully.');
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'done': return 'bg-green-100 text-green-800 border-green-300';
      case 'in_progress': return 'bg-blue-100 text-blue-800 border-blue-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'in_progress': return 'In Progress';
      case 'done': return 'Done';
      default: return 'Pending';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Task Manager
          </h1>
          <p className="text-gray-600">Organize your work, achieve your goals</p>
        </div>

        {/* Auth Section */}
        {!isAuthenticated ? (
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-8 border border-gray-100">
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setMode('login')}
                className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                  mode === 'login'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setMode('register')}
                className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                  mode === 'register'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Register
              </button>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAuthSubmit()}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors"
                  autoComplete="email"
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAuthSubmit()}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors"
                  autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                />
              </div>
              <button
                onClick={handleAuthSubmit}
                disabled={loading}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Processing...' : mode === 'register' ? 'Create Account' : 'Login'}
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{email}</p>
                  <p className="text-sm text-gray-500">Logged in</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors font-medium"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        )}

        {/* Messages */}
        {message && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded-xl">
            {message}
          </div>
        )}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-xl">
            {error}
          </div>
        )}

        {isAuthenticated ? (
          <>
            {/* Task Creation */}
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Plus className="w-6 h-6 text-indigo-600" />
                Create New Task
              </h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Task title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleCreateTask()}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors"
                />
                <textarea
                  placeholder="Task description (optional)"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors resize-none"
                  rows="3"
                />
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors"
                >
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
                <button
                  onClick={handleCreateTask}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  {loading ? 'Creating...' : 'Create Task'}
                </button>
              </div>
            </div>

            {/* Tasks List */}
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Tasks</h2>
              {tasks.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-10 h-10 text-gray-400" />
                  </div>
                  <p className="text-gray-500 text-lg">No tasks yet. Create your first task above!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      className="border-2 border-gray-200 rounded-xl p-4 sm:p-6 hover:shadow-md transition-all"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-3 mb-2">
                            {task.status === 'done' ? (
                              <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                            ) : (
                              <Circle className="w-6 h-6 text-gray-400 flex-shrink-0 mt-1" />
                            )}
                            <div className="flex-1">
                              <h3
                                className={`text-lg font-semibold ${
                                  task.status === 'done' ? 'line-through text-gray-500' : 'text-gray-800'
                                }`}
                              >
                                {task.title}
                              </h3>
                              {task.description && <p className="text-gray-600 mt-1">{task.description}</p>}
                            </div>
                          </div>
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                              task.status
                            )}`}
                          >
                            {getStatusLabel(task.status)}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleToggleDone(task)}
                            className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors font-medium text-sm"
                          >
                            {task.status === 'done' ? 'Undo' : 'Complete'}
                          </button>
                          <button
                            onClick={() => handleDelete(task)}
                            className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                            title="Delete (Admin only)"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-100 text-center">
            <p className="text-gray-600">Login to access your protected Tasks dashboard.</p>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Built with React & Tailwind CSS</p>
        </div>
      </div>
    </div>
  );
}