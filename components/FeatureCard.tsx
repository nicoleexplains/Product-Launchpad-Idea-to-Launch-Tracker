
import React from 'react';
import { Feature } from '../types';
import { Icon } from './Icon';

interface FeatureCardProps {
  feature: Feature;
}

const ValueMetric: React.FC<{ icon: React.ReactNode; label: string; value: string; }> = ({ icon, label, value }) => (
    <div className="flex items-center space-x-2 text-xs">
        {icon}
        <span className="text-slate-400">{label}:</span>
        <span className="font-semibold text-slate-200">{value}</span>
    </div>
);

export const FeatureCard: React.FC<FeatureCardProps> = ({ feature }) => {
  const roi = feature.actualCost > 0 ? (feature.estimatedValue / feature.actualCost) : 0;

  return (
    <div className="bg-slate-800 rounded-lg p-4 shadow-md border border-slate-700 hover:border-indigo-500 transition-colors duration-200">
      <h4 className="font-bold text-slate-100">{feature.name}</h4>
      <p className="text-sm text-slate-400 mt-1 mb-4">{feature.description}</p>
      
      <div className="space-y-2">
        <ValueMetric 
            icon={<Icon name="dollar" className="w-4 h-4 text-green-400" />} 
            label="Est. Value"
            value={`$${feature.estimatedValue.toLocaleString()}`}
        />
        <ValueMetric 
            icon={<Icon name="dollar" className="w-4 h-4 text-red-400" />} 
            label="Actual Cost"
            value={`$${feature.actualCost.toLocaleString()}`}
        />
         <ValueMetric 
            icon={<Icon name="clock" className="w-4 h-4 text-sky-400" />} 
            label="Time"
            value={`${feature.timeSpent}h`}
        />
      </div>

      <div className="mt-4 pt-3 border-t border-slate-700 flex justify-between items-center">
        <div className="flex items-center space-x-2 text-xs text-slate-400">
            <Icon name="users" className="w-4 h-4" />
            <span>{feature.linkedFeedback.length} Feedback Items</span>
        </div>
        {feature.actualCost > 0 && (
            <div className={`text-xs font-bold px-2 py-1 rounded-full ${roi >= 1 ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                {roi.toFixed(1)}x ROI
            </div>
        )}
      </div>
    </div>
  );
};
