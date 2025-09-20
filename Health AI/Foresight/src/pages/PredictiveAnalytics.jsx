import React from 'react';
import { ArrowTrendingUpIcon, ChartBarIcon } from '@heroicons/react/24/outline';

const PredictiveAnalytics = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Predictive Analytics</h1>
        <p className="text-gray-600">AI-powered disease progression tracking and risk assessment</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="medical-card">
          <div className="text-center py-8">
            <ArrowTrendingUpIcon className="mx-auto h-16 w-16 text-medical-600 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Disease Progression</h3>
            <p className="text-gray-600">Track how diseases evolve over time with AI predictions</p>
          </div>
        </div>
        
        <div className="medical-card">
          <div className="text-center py-8">
            <ChartBarIcon className="mx-auto h-16 w-16 text-medical-600 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Risk Assessment</h3>
            <p className="text-gray-600">Comprehensive patient risk analysis and recommendations</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictiveAnalytics;