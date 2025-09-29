
import React from 'react';
import { Icon } from './Icon';

interface HeaderProps {
  onAddFeature: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAddFeature }) => {
  return (
    <header className="bg-slate-900/70 backdrop-blur-sm sticky top-0 z-10 border-b border-slate-700">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
             <Icon name="lightbulb" className="w-8 h-8 text-indigo-400" />
            <h1 className="text-2xl font-bold text-slate-100 tracking-tight">Product Launchpad</h1>
          </div>
          <button
            onClick={onAddFeature}
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 transition-colors"
          >
            <Icon name="plus" className="w-5 h-5 mr-2 -ml-1" />
            New Feature
          </button>
        </div>
      </div>
    </header>
  );
};
