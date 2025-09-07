
import React from 'react';

export const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center p-10 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
    <div className="w-12 h-12 border-4 border-t-4 border-gray-200 border-t-secondary rounded-full animate-spin"></div>
    <p className="mt-4 text-lg font-medium text-gray-600 dark:text-gray-300">
      AI is analyzing...
    </p>
  </div>
);
