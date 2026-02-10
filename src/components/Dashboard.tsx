import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTasks } from '../hooks/useTasks';
import { TaskList } from './TaskList';
import { TaskForm } from './TaskForm';
import { UserProfile } from './UserProfile';
import { LogOut, Plus, User, ListTodo } from 'lucide-react';

export const Dashboard = () => {
  const { user, signOut } = useAuth();
  const { tasks, loading, createTask, updateTask, deleteTask } = useTasks();
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [view, setView] = useState<'tasks' | 'profile'>('tasks');

  const handleCreateTask = async (taskData: any) => {
    const result = await createTask(taskData);
    if (!result.error) {
      setShowTaskForm(false);
    }
    return result;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Task Manager</h1>
              <p className="text-sm text-gray-600 mt-1">{user?.email}</p>
            </div>
            <button
              onClick={signOut}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setView('tasks')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
              view === 'tasks'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <ListTodo className="w-4 h-4" />
            Tasks
          </button>
          <button
            onClick={() => setView('profile')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
              view === 'profile'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <User className="w-4 h-4" />
            Profile
          </button>
        </div>

        {view === 'profile' ? (
          <UserProfile />
        ) : (
          <div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Your Tasks</h2>
                  <p className="text-sm text-gray-600 mt-1">
                    Manage and organize your tasks efficiently
                  </p>
                </div>
                <button
                  onClick={() => setShowTaskForm(!showTaskForm)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  <Plus className="w-4 h-4" />
                  New Task
                </button>
              </div>

              {showTaskForm && (
                <div className="mb-6">
                  <TaskForm
                    onSubmit={handleCreateTask}
                    onCancel={() => setShowTaskForm(false)}
                  />
                </div>
              )}

              <TaskList
                tasks={tasks}
                loading={loading}
                onUpdate={updateTask}
                onDelete={deleteTask}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
