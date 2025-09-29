
import React, { useMemo } from 'react';
import { Feature, FeatureStage } from '../types';
import { KanbanBoard } from './KanbanBoard';
import { ValueTraceChart } from './ValueTraceChart';
import { Icon } from './Icon';

interface DashboardProps {
  features: Feature[];
}

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-slate-800/50 rounded-lg p-5 shadow-lg flex items-center space-x-4">
        <div className="bg-slate-700 p-3 rounded-full">
            {icon}
        </div>
        <div>
            <p className="text-sm font-medium text-slate-400">{title}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
        </div>
    </div>
);

export const Dashboard: React.FC<DashboardProps> = ({ features }) => {
    const launchedFeatures = useMemo(() => features.filter(f => f.stage === FeatureStage.Launched), [features]);

    const totalEstimatedValue = useMemo(() => 
        launchedFeatures.reduce((acc, f) => acc + f.estimatedValue, 0), 
        [launchedFeatures]
    );

    const totalActualCost = useMemo(() => 
        launchedFeatures.reduce((acc, f) => acc + f.actualCost, 0),
        [launchedFeatures]
    );

    const featuresInDev = useMemo(() => 
        features.filter(f => f.stage === FeatureStage.Development).length,
        [features]
    );

    const netValue = totalEstimatedValue - totalActualCost;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title="Total Launched Value" 
            value={`$${(totalEstimatedValue / 1000).toFixed(0)}k`}
            icon={<Icon name="dollar" className="w-6 h-6 text-green-400" />} 
          />
          <StatCard 
            title="Net Value (Value - Cost)" 
            value={`$${(netValue / 1000).toFixed(0)}k`}
            icon={<Icon name="dollar" className={`w-6 h-6 ${netValue >= 0 ? 'text-green-400' : 'text-red-400'}`} />} 
          />
          <StatCard 
            title="Features in Development" 
            value={String(featuresInDev)}
            icon={<Icon name="clock" className="w-6 h-6 text-sky-400" />} 
          />
           <StatCard 
            title="Total Features Tracked" 
            value={String(features.length)}
            icon={<Icon name="lightbulb" className="w-6 h-6 text-amber-400" />} 
          />
      </div>

      <div className="bg-slate-800/50 p-4 sm:p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-bold text-white mb-4">Value Trace: Estimated Value vs. Actual Cost</h2>
          <ValueTraceChart data={launchedFeatures} />
      </div>

      <div>
        <h2 className="text-xl font-bold text-white mb-4">Feature Development Pipeline</h2>
        <KanbanBoard features={features} />
      </div>
    </div>
  );
};
