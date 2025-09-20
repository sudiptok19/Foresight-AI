import React from 'react';
import { 
  UserGroupIcon, 
  ExclamationTriangleIcon, 
  CheckCircleIcon,
  ClockIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from '@heroicons/react/24/outline';

const Dashboard = () => {
  const stats = [
    {
      name: 'Total Patients Scanned',
      value: '2,547',
      change: '+12%',
      changeType: 'increase',
      icon: UserGroupIcon,
    },
    {
      name: 'Critical Cases Detected',
      value: '23',
      change: '+3',
      changeType: 'increase',
      icon: ExclamationTriangleIcon,
      urgent: true,
    },
    {
      name: 'Early Detections',
      value: '156',
      change: '+18%',
      changeType: 'increase',
      icon: CheckCircleIcon,
    },
    {
      name: 'Avg. Processing Time',
      value: '2.3s',
      change: '-0.5s',
      changeType: 'decrease',
      icon: ClockIcon,
    },
  ];

  const recentAlerts = [
    {
      id: 1,
      patient: 'John Doe',
      condition: 'Lung Nodule Detected',
      confidence: 94,
      urgency: 'high',
      time: '5 minutes ago',
    },
    {
      id: 2,
      patient: 'Sarah Johnson',
      condition: 'Early Stage Melanoma',
      confidence: 89,
      urgency: 'high',
      time: '12 minutes ago',
    },
    {
      id: 3,
      patient: 'Michael Chen',
      condition: 'Suspicious Brain Lesion',
      confidence: 87,
      urgency: 'medium',
      time: '25 minutes ago',
    },
    {
      id: 4,
      patient: 'Emily Davis',
      condition: 'Cardiac Anomaly',
      confidence: 76,
      urgency: 'medium',
      time: '1 hour ago',
    },
  ];

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high':
        return 'text-red-700 bg-red-50 border-red-200';
      case 'medium':
        return 'text-yellow-700 bg-yellow-50 border-yellow-200';
      case 'low':
        return 'text-green-700 bg-green-50 border-green-200';
      default:
        return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Medical AI Dashboard</h1>
        <p className="text-gray-600">Real-time disease detection and patient monitoring</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className={`medical-card ${stat.urgent ? 'border-red-200 bg-red-50' : ''}`}
          >
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <stat.icon
                  className={`h-8 w-8 ${
                    stat.urgent ? 'text-red-600' : 'text-medical-600'
                  }`}
                />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {stat.name}
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {stat.value}
                    </div>
                    <div
                      className={`ml-2 flex items-baseline text-sm font-semibold ${
                        stat.changeType === 'increase'
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}
                    >
                      {stat.changeType === 'increase' ? (
                        <ArrowTrendingUpIcon className="h-4 w-4 mr-1" />
                      ) : (
                        <ArrowTrendingDownIcon className="h-4 w-4 mr-1" />
                      )}
                      {stat.change}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent AI Alerts */}
        <div className="medical-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              Recent AI Detections
            </h3>
            <span className="text-sm text-gray-500">Last 24 hours</span>
          </div>
          <div className="space-y-4">
            {recentAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 rounded-lg border ${getUrgencyColor(alert.urgency)}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium">{alert.patient}</h4>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        alert.urgency === 'high' ? 'bg-red-100 text-red-800' :
                        alert.urgency === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {alert.urgency} priority
                      </span>
                    </div>
                    <p className="text-sm mt-1">{alert.condition}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500">{alert.time}</span>
                      <span className="text-xs font-medium">
                        Confidence: {alert.confidence}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <button className="w-full text-center text-sm text-medical-600 hover:text-medical-700 font-medium">
              View All Alerts →
            </button>
          </div>
        </div>

        {/* System Performance */}
        <div className="medical-card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            AI System Performance
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Detection Accuracy
                </span>
                <span className="text-sm text-gray-500">94.7%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full"
                  style={{ width: '94.7%' }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Processing Speed
                </span>
                <span className="text-sm text-gray-500">98.2%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-medical-600 h-2 rounded-full"
                  style={{ width: '98.2%' }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  System Uptime
                </span>
                <span className="text-sm text-gray-500">99.9%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full"
                  style={{ width: '99.9%' }}
                ></div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-700">Models Deployed:</span>
                <span className="font-medium">12 Active</span>
              </div>
              <div className="flex items-center justify-between text-sm mt-1">
                <span className="text-gray-700">Last Model Update:</span>
                <span className="font-medium">2 hours ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <div className="medical-card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button className="medical-button">
              Upload Medical Images
            </button>
            <button className="medical-button">
              Start New Diagnosis
            </button>
            <button className="medical-button">
              View Patient Reports
            </button>
            <button className="medical-button">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;