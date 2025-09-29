
import React from 'react';
import { Feature, FeatureStage } from '../types';
import { FeatureCard } from './FeatureCard';

interface KanbanBoardProps {
  features: Feature[];
}

const STAGE_ORDER: FeatureStage[] = [
  FeatureStage.Idea,
  FeatureStage.Discovery,
  FeatureStage.Development,
  FeatureStage.Testing,
  FeatureStage.Launched,
];

const STAGE_COLORS: Record<FeatureStage, string> = {
    [FeatureStage.Idea]: 'border-purple-500',
    [FeatureStage.Discovery]: 'border-sky-500',
    [FeatureStage.Development]: 'border-amber-500',
    [FeatureStage.Testing]: 'border-orange-500',
    [FeatureStage.Launched]: 'border-green-500',
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({ features }) => {
  return (
    <div className="w-full overflow-x-auto pb-4">
      <div className="inline-grid grid-flow-col auto-cols-min sm:auto-cols-fr gap-6">
        {STAGE_ORDER.map(stage => (
          <div key={stage} className="w-72 sm:w-auto flex-shrink-0">
            <div className={`flex items-center justify-between p-2 border-t-4 ${STAGE_COLORS[stage]} bg-slate-800 rounded-t-lg`}>
                <h3 className="font-semibold text-slate-100">{stage}</h3>
                <span className="text-sm font-bold bg-slate-700 text-slate-300 rounded-full px-2 py-0.5">
                    {features.filter(f => f.stage === stage).length}
                </span>
            </div>
            <div className="bg-slate-800/50 p-2 space-y-4 rounded-b-lg h-full max-h-[60vh] overflow-y-auto">
              {features
                .filter(f => f.stage === stage)
                .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
                .map(feature => (
                  <FeatureCard key={feature.id} feature={feature} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
