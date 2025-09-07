
import React from 'react';

interface TopicInputProps {
  topic: string;
  setTopic: (topic: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

const AnalyzeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
    </svg>
);


export const TopicInput: React.FC<TopicInputProps> = ({ topic, setTopic, onAnalyze, isLoading }) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      onAnalyze();
    }
  };
    
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg animate-fade-in">
      <label htmlFor="topic-input" className="block text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">
        Trending Topic
      </label>
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          id="topic-input"
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g., 'The latest AI advancements' or 'Global shift to renewable energy'"
          className="flex-grow w-full px-4 py-3 bg-light dark:bg-gray-700 text-gray-900 dark:text-gray-100 border-2 border-transparent rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary transition duration-300 outline-none"
          disabled={isLoading}
        />
        <button
          onClick={onAnalyze}
          disabled={isLoading || !topic.trim()}
          className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary hover:bg-blue-800 dark:bg-secondary dark:hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300"
        >
          {isLoading ? 'Analyzing...' : <><AnalyzeIcon /> Analyze</>}
        </button>
      </div>
    </div>
  );
};
