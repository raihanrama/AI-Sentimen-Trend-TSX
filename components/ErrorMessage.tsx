
import React from 'react';

interface ErrorMessageProps {
  message: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => (
  <div className="bg-red-100 dark:bg-red-900 border-l-4 border-red-500 dark:border-red-400 text-red-700 dark:text-red-200 p-4 rounded-lg shadow-md animate-fade-in" role="alert">
    <p className="font-bold">An Error Occurred</p>
    <p>{message}</p>
  </div>
);
