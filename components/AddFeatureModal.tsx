
import React, { useState } from 'react';
import { Feature } from '../types';
import { suggestFeatureFromPainPoint } from '../services/geminiService';
import { Icon } from './Icon';

interface AddFeatureModalProps {
  onClose: () => void;
  onAdd: (feature: Omit<Feature, 'id' | 'stage' | 'linkedFeedback' | 'actualCost' | 'timeSpent' | 'createdAt'>) => void;
}

export const AddFeatureModal: React.FC<AddFeatureModalProps> = ({ onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [estimatedValue, setEstimatedValue] = useState('');
  
  const [painPoint, setPainPoint] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && description && estimatedValue) {
      onAdd({ name, description, estimatedValue: parseInt(estimatedValue, 10) });
    }
  };
  
  const handleGenerateWithAI = async () => {
      if (!painPoint) {
          setError('Please enter a customer pain point.');
          return;
      }
      setIsLoading(true);
      setError(null);
      try {
          const suggestion = await suggestFeatureFromPainPoint(painPoint);
          setName(suggestion.name);
          setDescription(suggestion.description);
      } catch (err: any) {
          setError(err.message || 'An unexpected error occurred.');
      } finally {
          setIsLoading(false);
      }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4">
      <div className="bg-slate-800 rounded-lg shadow-xl w-full max-w-lg border border-slate-700" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b border-slate-700">
          <h2 className="text-lg font-semibold text-white">Add New Feature Idea</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <Icon name="x" className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            
            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <label htmlFor="painPoint" className="block text-sm font-medium text-indigo-300">
                    Describe a customer pain point
                </label>
                <div className="mt-2 flex items-center space-x-2">
                    <input
                      id="painPoint"
                      type="text"
                      value={painPoint}
                      onChange={(e) => setPainPoint(e.target.value)}
                      placeholder="e.g., 'Users struggle to find relevant reports'"
                      className="flex-grow bg-slate-700 border border-slate-600 text-white placeholder-slate-400 sm:text-sm rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <button
                        type="button"
                        onClick={handleGenerateWithAI}
                        disabled={isLoading}
                        className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500"
                    >
                        {isLoading ? (
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        ) : (
                           <Icon name="sparkles" className="w-5 h-5"/>
                        )}
                        <span className="ml-2">Generate</span>
                    </button>
                </div>
                {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
            </div>

            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-300">Feature Name</label>
              <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-slate-300">Description</label>
              <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} required rows={3} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"></textarea>
            </div>
            <div>
              <label htmlFor="estimatedValue" className="block text-sm font-medium text-slate-300">Estimated Value ($)</label>
              <input type="number" id="estimatedValue" value={estimatedValue} onChange={(e) => setEstimatedValue(e.target.value)} required placeholder="e.g. 50000" className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
          </div>

          <div className="bg-slate-800/50 px-4 py-3 sm:px-6 flex justify-end space-x-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium rounded-md text-slate-300 bg-slate-700 hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500">
              Add Feature
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
