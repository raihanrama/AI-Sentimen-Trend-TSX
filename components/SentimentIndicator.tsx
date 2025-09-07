
import React from 'react';
import { Sentiment } from '../types';

interface SentimentIndicatorProps {
  sentiment: Sentiment;
}

const PositiveIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-.464 5.535a.5.5 0 01.708 0 4.5 4.5 0 01-6.364 0 .5.5 0 01.708-.708 3.5 3.5 0 004.948 0 .5.5 0 01.708.708z" clipRule="evenodd" />
    </svg>
);

const NeutralIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-7.5 4a.5.5 0 01.5-.5h7a.5.5 0 010 1h-7a.5.5 0 01-.5-.5z" clipRule="evenodd" />
    </svg>
);

const NegativeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-2.83 5.83a.5.5 0 01.707.707 3.5 3.5 0 00-4.95 0 .5.5 0 01-.707-.707 4.5 4.5 0 016.364 0z" clipRule="evenodd" />
    </svg>
);


const sentimentConfig = {
  [Sentiment.Positive]: {
    Icon: PositiveIcon,
    color: 'text-green-500',
    label: 'Positive',
  },
  [Sentiment.Neutral]: {
    Icon: NeutralIcon,
    color: 'text-yellow-500',
    label: 'Neutral',
  },
  [Sentiment.Negative]: {
    Icon: NegativeIcon,
    color: 'text-red-500',
    label: 'Negative',
  },
   [Sentiment.Unknown]: {
    Icon: NeutralIcon,
    color: 'text-gray-500',
    label: 'Unknown',
  },
};

export const SentimentIndicator: React.FC<SentimentIndicatorProps> = ({ sentiment }) => {
  const { Icon, color, label } = sentimentConfig[sentiment] || sentimentConfig[Sentiment.Unknown];
  return (
    <div className="flex flex-col items-center space-y-2">
      <div className={color}>
        <Icon />
      </div>
      <span className={`text-2xl font-bold ${color}`}>{label}</span>
    </div>
  );
};
