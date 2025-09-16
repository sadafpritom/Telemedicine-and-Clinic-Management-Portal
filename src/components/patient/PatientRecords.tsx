import React, { useState, useEffect } from 'react';
import { FileText, Heart, Thermometer, Activity, Pill, Calendar, Download } from 'lucide-react';
import { getMedicalRecords, getPrescriptions } from '../../services/mockData';
import { MedicalRecord, Prescription } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import LoadingSpinner from '../common/LoadingSpinner';

const PatientRecords: React.FC = () => {
  const { user } = useAuth();
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'records' | 'prescriptions' | 'vitals'>('records');

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.id) return;
      
      try {
        const [recordsData, prescriptionsData] = await Promise.all([
          getMedicalRecords(user.id),
          getPrescriptions(user.id)
        ]);
        setMedicalRecords(recordsData);
        setPrescriptions(prescriptionsData);
      } catch (error) {
        console.error('Error fetching patient records:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user?.id]);

  if (loading) return <LoadingSpinner />;

  const mockVitals = [
    { date: '2025-01-15', bloodPressure: '120/80', heartRate: '72', temperature: '98.6°F', weight: '165 lbs' },
    { date: '2025-01-10', bloodPressure: '118/76', heartRate: '68', temperature: '98.4°F', weight: '164 lbs' },
    { date: '2025-01-05', bloodPressure: '122/82', heartRate: '74', temperature: '98.7°F', weight: '166 lbs' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Medical Records
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            View your complete medical history and records
          </p>
        </div>
        
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200">
          <Download className="w-5 h-5" />
          <span>Export Records</span>
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          {[
            { key: 'records', label: 'Medical Records', icon: FileText },
            { key: 'prescriptions', label: 'Prescriptions', icon: Pill },
            { key: 'vitals', label: 'Vital Signs', icon: Activity }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as 'records' | 'prescriptions' | 'vitals')}
                className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors duration-200 ${
                  activeTab === tab.key
                    ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-500'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="p-6">
          {/* Medical Records Tab */}
          {activeTab === 'records' && (
            <div className="space-y-6">
              {medicalRecords.map((record) => (
                <div
                  key={record.id}
                  className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        record.type === 'consultation' ? 'bg-blue-100 dark:bg-blue-900/20' :
                        record.type === 'diagnosis' ? 'bg-red-100 dark:bg-red-900/20' :
                        record.type === 'prescription' ? 'bg-green-100 dark:bg-green-900/20' :
                        'bg-purple-100 dark:bg-purple-900/20'
                      }`}>
                        <FileText className={`w-6 h-6 ${
                          record.type === 'consultation' ? 'text-blue-500' :
                          record.type === 'diagnosis' ? 'text-red-500' :
                          record.type === 'prescription' ? 'text-green-500' :
                          'text-purple-500'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {record.title}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mt-1">
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(record.date).toLocaleDateString()}</span>
                          </span>
                          <span className={`px-2 py-1 rounded text-xs font-medium capitalize ${
                            record.type === 'consultation' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400' :
                            record.type === 'diagnosis' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' :
                            record.type === 'prescription' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                            'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400'
                          }`}>
                            {record.type.replace('-', ' ')}
                          </span>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 mt-3">
                          {record.description}
                        </p>
                      </div>
                    </div>
                    <button className="text-blue-500 hover:text-blue-700 text-sm font-medium">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Prescriptions Tab */}
          {activeTab === 'prescriptions' && (
            <div className="space-y-6">
              {prescriptions.map((prescription) => (
                <div
                  key={prescription.id}
                  className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                        <Pill className="w-6 h-6 text-green-500" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          Prescription #{prescription.id}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Prescribed on {new Date(prescription.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      prescription.status === 'active' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                    }`}>
                      {prescription.status}
                    </span>
                  </div>
                  
                  <div className="space-y-4">
                    {prescription.medications.map((medication, index) => (
                      <div
                        key={index}
                        className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-600"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900 dark:text-white">
                            {medication.name}
                          </h4>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {medication.dosage}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">Frequency:</span>
                            <span className="ml-2 text-gray-900 dark:text-white">{medication.frequency}</span>
                          </div>
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">Duration:</span>
                            <span className="ml-2 text-gray-900 dark:text-white">{medication.duration}</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                          <strong>Instructions:</strong> {medication.instructions}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Vital Signs Tab */}
          {activeTab === 'vitals' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/10 dark:to-pink-900/10 p-6 rounded-lg border border-red-200 dark:border-red-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-red-600 dark:text-red-400">
                        Blood Pressure
                      </p>
                      <p className="text-2xl font-bold text-red-700 dark:text-red-300">
                        120/80
                      </p>
                      <p className="text-xs text-red-600 dark:text-red-400">
                        Normal
                      </p>
                    </div>
                    <Heart className="w-8 h-8 text-red-500" />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/10 dark:to-cyan-900/10 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                        Heart Rate
                      </p>
                      <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                        72 BPM
                      </p>
                      <p className="text-xs text-blue-600 dark:text-blue-400">
                        Normal
                      </p>
                    </div>
                    <Activity className="w-8 h-8 text-blue-500" />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/10 dark:to-orange-900/10 p-6 rounded-lg border border-yellow-200 dark:border-yellow-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-yellow-600 dark:text-yellow-400">
                        Temperature
                      </p>
                      <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-300">
                        98.6°F
                      </p>
                      <p className="text-xs text-yellow-600 dark:text-yellow-400">
                        Normal
                      </p>
                    </div>
                    <Thermometer className="w-8 h-8 text-yellow-500" />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10 p-6 rounded-lg border border-green-200 dark:border-green-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-green-600 dark:text-green-400">
                        Weight
                      </p>
                      <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                        165 lbs
                      </p>
                      <p className="text-xs text-green-600 dark:text-green-400">
                        Healthy
                      </p>
                    </div>
                    <Activity className="w-8 h-8 text-green-500" />
                  </div>
                </div>
              </div>

              {/* Vitals History */}
              <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Vital Signs History
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Blood Pressure
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Heart Rate
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Temperature
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Weight
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                      {mockVitals.map((vital, index) => (
                        <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {new Date(vital.date).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {vital.bloodPressure}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {vital.heartRate} BPM
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {vital.temperature}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {vital.weight}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientRecords;