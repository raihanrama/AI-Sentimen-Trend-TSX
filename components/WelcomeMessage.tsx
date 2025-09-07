
import React from 'react';

export const WelcomeMessage: React.FC = () => (
  <div className="text-center p-10 bg-white dark:bg-gray-800 rounded-xl shadow-lg animate-fade-in">
    <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-2">Welcome to TrendSense AI</h2>
    <p className="text-gray-600 dark:text-gray-300">
      Enter a trending topic above to get an instant AI-powered summary and sentiment analysis.
    </p>
  </div>
);
