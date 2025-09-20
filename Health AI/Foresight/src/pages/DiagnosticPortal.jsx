import React from 'react';

const DiagnosticPortal = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">AI Diagnostic Portal</h1>
        <p className="text-gray-600">Real-time AI diagnostic support and clinical decision tools</p>
      </div>
      
      <div className="medical-card text-center py-12">
        <div className="animate-pulse">
          <div className="mx-auto h-12 w-12 bg-medical-100 rounded-full flex items-center justify-center mb-4">
            <span className="text-medical-600 font-bold">AI</span>
          </div>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Diagnostic Portal Coming Soon</h3>
        <p className="text-gray-600">Advanced AI diagnostic tools and clinical decision support systems</p>
      </div>
    </div>
  );
};

export default DiagnosticPortal;