import React, { useState, useRef } from 'react';
import { 
  PhotoIcon, 
  CloudArrowUpIcon, 
  EyeIcon, 
  DocumentTextIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const MedicalImageAnalysis = () => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [selectedImageType, setSelectedImageType] = useState('xray');
  const fileInputRef = useRef(null);

  const imageTypes = [
    { id: 'xray', name: 'X-Ray', description: 'Chest, bone, and joint imaging' },
    { id: 'mri', name: 'MRI', description: 'Brain, spine, and soft tissue' },
    { id: 'ct', name: 'CT Scan', description: 'Detailed cross-sectional images' },
    { id: 'ultrasound', name: 'Ultrasound', description: 'Real-time organ imaging' },
    { id: 'mammography', name: 'Mammography', description: 'Breast cancer screening' },
    { id: 'dermatology', name: 'Dermatology', description: 'Skin lesion analysis' },
  ];

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target.result);
        setAnalysisResults(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = () => {
    if (!uploadedImage) return;
    
    setIsAnalyzing(true);
    
    // Simulate AI analysis with realistic delay
    setTimeout(() => {
      const mockResults = generateMockAnalysis(selectedImageType);
      setAnalysisResults(mockResults);
      setIsAnalyzing(false);
    }, 3000);
  };

  const generateMockAnalysis = (imageType) => {
    const baseResults = {
      confidence: Math.floor(Math.random() * 20) + 80, // 80-99%
      processingTime: (Math.random() * 2 + 1).toFixed(1), // 1-3 seconds
      timestamp: new Date().toLocaleString(),
    };

    switch (imageType) {
      case 'xray':
        return {
          ...baseResults,
          findings: [
            {
              condition: 'Lung Nodule',
              probability: 87,
              location: 'Right upper lobe',
              severity: 'moderate',
              recommendation: 'Follow-up CT scan recommended within 3 months'
            },
            {
              condition: 'Pleural Effusion',
              probability: 23,
              location: 'Left costophrenic angle',
              severity: 'mild',
              recommendation: 'Monitor for progression'
            }
          ],
          summary: 'Suspicious nodule detected requiring immediate attention',
          riskLevel: 'moderate'
        };
      
      case 'mri':
        return {
          ...baseResults,
          findings: [
            {
              condition: 'White Matter Lesions',
              probability: 76,
              location: 'Periventricular region',
              severity: 'mild',
              recommendation: 'Clinical correlation recommended'
            }
          ],
          summary: 'Multiple small lesions consistent with microangiopathy',
          riskLevel: 'low'
        };
      
      case 'dermatology':
        return {
          ...baseResults,
          findings: [
            {
              condition: 'Melanoma',
              probability: 94,
              location: 'Asymmetric lesion',
              severity: 'high',
              recommendation: 'Immediate biopsy required'
            }
          ],
          summary: 'High probability malignant lesion detected',
          riskLevel: 'high'
        };
      
      default:
        return {
          ...baseResults,
          findings: [
            {
              condition: 'Normal Findings',
              probability: 95,
              location: 'No abnormalities detected',
              severity: 'none',
              recommendation: 'Routine follow-up as scheduled'
            }
          ],
          summary: 'No significant abnormalities detected',
          riskLevel: 'low'
        };
    }
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'high': return 'text-red-700 bg-red-50 border-red-200';
      case 'moderate': return 'text-yellow-700 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-700 bg-green-50 border-green-200';
      default: return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">AI Medical Image Analysis</h1>
        <p className="text-gray-600">Upload medical images for real-time AI-powered diagnosis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Section */}
        <div className="lg:col-span-1 space-y-6">
          {/* Image Type Selection */}
          <div className="medical-card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Select Image Type</h3>
            <div className="space-y-3">
              {imageTypes.map((type) => (
                <label key={type.id} className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="imageType"
                    value={type.id}
                    checked={selectedImageType === type.id}
                    onChange={(e) => setSelectedImageType(e.target.value)}
                    className="mt-1 h-4 w-4 text-medical-600 focus:ring-medical-500 border-gray-300"
                  />
                  <div className="flex-1">
                    <span className="font-medium text-gray-900">{type.name}</span>
                    <p className="text-sm text-gray-500">{type.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Upload Area */}
          <div className="medical-card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Upload Image</h3>
            <div 
              className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-medical-400 transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
              <div className="mt-4">
                <p className="text-sm text-gray-900">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500">PNG, JPG, DICOM up to 50MB</p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept="image/*,.dcm"
                onChange={handleImageUpload}
              />
            </div>

            {uploadedImage && (
              <div className="mt-4">
                <div className="relative">
                  <img
                    src={uploadedImage}
                    alt="Uploaded medical image"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute top-2 right-2">
                    <span className="px-2 py-1 bg-medical-600 text-white text-xs rounded-full">
                      {selectedImageType.toUpperCase()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={startAnalysis}
                  disabled={isAnalyzing}
                  className="mt-4 w-full medical-button disabled:opacity-50"
                >
                  {isAnalyzing ? (
                    <div className="flex items-center justify-center">
                      <ClockIcon className="animate-spin h-4 w-4 mr-2" />
                      Analyzing...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <EyeIcon className="h-4 w-4 mr-2" />
                      Start AI Analysis
                    </div>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-2">
          {isAnalyzing && (
            <div className="medical-card text-center">
              <div className="animate-pulse">
                <ClockIcon className="mx-auto h-12 w-12 text-medical-600 animate-spin" />
                <h3 className="mt-4 text-lg font-medium text-gray-900">AI Analysis in Progress</h3>
                <p className="text-gray-600">Processing medical image with deep learning models...</p>
                <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-medical-600 h-2 rounded-full animate-pulse" style={{width: '75%'}}></div>
                </div>
              </div>
            </div>
          )}

          {analysisResults && (
            <div className="space-y-6">
              {/* Summary Card */}
              <div className={`medical-card border-l-4 ${
                analysisResults.riskLevel === 'high' ? 'border-red-500' :
                analysisResults.riskLevel === 'moderate' ? 'border-yellow-500' :
                'border-green-500'
              }`}>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">Analysis Summary</h3>
                    <p className="text-gray-600 mt-1">{analysisResults.summary}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(analysisResults.riskLevel)}`}>
                    {analysisResults.riskLevel.toUpperCase()} RISK
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-200">
                  <div>
                    <span className="text-sm text-gray-500">Confidence</span>
                    <p className="font-semibold">{analysisResults.confidence}%</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Processing Time</span>
                    <p className="font-semibold">{analysisResults.processingTime}s</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Analyzed</span>
                    <p className="font-semibold">{analysisResults.timestamp}</p>
                  </div>
                </div>
              </div>

              {/* Detailed Findings */}
              <div className="medical-card">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Detailed Findings</h3>
                <div className="space-y-4">
                  {analysisResults.findings.map((finding, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <h4 className="font-medium text-gray-900">{finding.condition}</h4>
                            {finding.severity === 'high' && (
                              <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />
                            )}
                            {finding.severity === 'none' && (
                              <CheckCircleIcon className="h-5 w-5 text-green-500" />
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{finding.location}</p>
                          <p className="text-sm text-gray-700 mt-2">{finding.recommendation}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-lg font-semibold text-gray-900">{finding.probability}%</span>
                          <p className="text-sm text-gray-500">Probability</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="medical-card">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Next Steps</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button className="medical-button">
                    <DocumentTextIcon className="h-4 w-4 mr-2" />
                    Generate Report
                  </button>
                  <button className="medical-button">
                    <CloudArrowUpIcon className="h-4 w-4 mr-2" />
                    Save to Patient File
                  </button>
                  <button className="medical-button">
                    <EyeIcon className="h-4 w-4 mr-2" />
                    Get Second Opinion
                  </button>
                </div>
              </div>
            </div>
          )}

          {!uploadedImage && !isAnalyzing && !analysisResults && (
            <div className="medical-card text-center">
              <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-4 text-lg font-medium text-gray-900">Ready for Analysis</h3>
              <p className="text-gray-600">Upload a medical image to begin AI-powered diagnosis</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MedicalImageAnalysis;