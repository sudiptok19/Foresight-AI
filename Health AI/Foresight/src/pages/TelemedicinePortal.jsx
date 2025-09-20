import React from 'react';
import { VideoCameraIcon, MicrophoneIcon, PhoneIcon } from '@heroicons/react/24/outline';

const TelemedicinePortal = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Telemedicine Portal</h1>
        <p className="text-gray-600">Remote consultations with AI-powered diagnostic support</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="medical-card">
          <div className="text-center py-8">
            <VideoCameraIcon className="mx-auto h-16 w-16 text-medical-600 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Video Consultation</h3>
            <p className="text-gray-600 mb-4">Start secure video calls with patients and AI assistance</p>
            <button className="medical-button">Start Video Call</button>
          </div>
        </div>
        
        <div className="medical-card">
          <div className="text-center py-8">
            <PhoneIcon className="mx-auto h-16 w-16 text-medical-600 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Voice Consultation</h3>
            <p className="text-gray-600 mb-4">Audio-only consultations with real-time transcription</p>
            <button className="medical-button">Start Voice Call</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TelemedicinePortal;