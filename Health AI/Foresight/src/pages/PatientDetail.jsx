import React from 'react';
import { useParams } from 'react-router-dom';

const PatientDetail = () => {
  const { id } = useParams();
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Patient Details</h1>
        <p className="text-gray-600">Comprehensive patient information and AI analysis history</p>
      </div>
      
      <div className="medical-card text-center py-12">
        <h3 className="text-lg font-medium text-gray-900 mb-2">Patient ID: {id}</h3>
        <p className="text-gray-600">Detailed patient view with medical history, AI analysis results, and treatment recommendations</p>
      </div>
    </div>
  );
};

export default PatientDetail;