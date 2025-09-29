
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { AddFeatureModal } from './components/AddFeatureModal';
import { initialFeatures } from './constants';
import { Feature, FeatureStage } from './types';

function App() {
  const [features, setFeatures] = useState<Feature[]>(initialFeatures);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddFeature = useCallback((newFeatureData: Omit<Feature, 'id' | 'stage' | 'linkedFeedback' | 'actualCost' | 'timeSpent' | 'createdAt'>) => {
    const newFeature: Feature = {
      ...newFeatureData,
      id: `feat-${Date.now()}`,
      stage: FeatureStage.Idea,
      linkedFeedback: [],
      actualCost: 0,
      timeSpent: 0,
      createdAt: new Date(),
    };
    setFeatures(prevFeatures => [...prevFeatures, newFeature]);
    setIsModalOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 font-sans">
      <Header onAddFeature={() => setIsModalOpen(true)} />
      <main className="p-4 sm:p-6 lg:p-8">
        <Dashboard features={features} />
      </main>
      {isModalOpen && (
        <AddFeatureModal
          onClose={() => setIsModalOpen(false)}
          onAdd={handleAddFeature}
        />
      )}
    </div>
  );
}

export default App;
