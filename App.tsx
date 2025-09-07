
import React from 'react';
import { Dashboard } from './components/Dashboard';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-light dark:bg-dark text-gray-800 dark:text-gray-200 font-sans">
      <header className="bg-white dark:bg-gray-900 shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl sm:text-3xl font-bold text-primary dark:text-secondary">
            TrendSense AI
          </h1>
          <p className="hidden sm:block text-sm text-gray-500 dark:text-gray-400">Your AI-Powered Trend Analysis Dashboard</p>
        </div>
      </header>
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <Dashboard />
      </main>
      <footer className="text-center py-4 text-gray-500 dark:text-gray-400 text-sm">
        <p>Powered by Gemini AI</p>
      </footer>
    </div>
  );
};

export default App;
