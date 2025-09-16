import React, { useState, useEffect } from 'react';
import { Calendar, Clock, FileText, CreditCard, Video, Pill } from 'lucide-react';
import { getAppointments, getMedicalRecords, getPrescriptions, getBills } from '../../services/mockData';
import { Appointment, MedicalRecord, Prescription, Bill } from '../../types';
import LoadingSpinner from '../common/LoadingSpinner';

const PatientDashboard: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [appointmentsData, recordsData, prescriptionsData, billsData] = await Promise.all([
          getAppointments(),
          getMedicalRecords('pt-1'),
          getPrescriptions('pt-1'),
          getBills('pt-1')
        ]);
        
        // Filter appointments for current patient
        const patientAppointments = appointmentsData.filter(apt => apt.patientId === 'pt-1');
        setAppointments(patientAppointments);
        setMedicalRecords(recordsData);
        setPrescriptions(prescriptionsData);
        setBills(billsData);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <LoadingSpinner />;

  const upcomingAppointments = appointments.filter(apt => new Date(apt.date) >= new Date());
  const activePrescriptions = prescriptions.filter(rx => rx.status === 'active');
  const pendingBills = bills.filter(bill => bill.status === 'pending');

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          My Health Dashboard
        </h1>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Welcome back, John Doe
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Upcoming Appointments
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {upcomingAppointments.length}
              </p>
            </div>
            <Calendar className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Active Prescriptions
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {activePrescriptions.length}
              </p>
            </div>
            <Pill className="w-8 h-8 text-emerald-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Medical Records
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {medicalRecords.length}
              </p>
            </div>
            <FileText className="w-8 h-8 text-orange-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Pending Bills
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {pendingBills.length}
              </p>
            </div>
            <CreditCard className="w-8 h-8 text-red-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Upcoming Appointments
          </h2>
          <div className="space-y-4">
            {upcomingAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                    {appointment.type === 'video' ? (
                      <Video className="w-6 h-6 text-blue-500" />
                    ) : (
                      <Calendar className="w-6 h-6 text-blue-500" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      Dr. Sarah Wilson
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(appointment.date).toLocaleDateString()} at {appointment.time}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {appointment.reason}
                    </p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200">
                  {appointment.type === 'video' ? 'Join Call' : 'View Details'}
                </button>
              </div>
            ))}
            {upcomingAppointments.length === 0 && (
              <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                No upcoming appointments
              </p>
            )}
          </div>
        </div>

        {/* Recent Medical Records */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Recent Medical Records
          </h2>
          <div className="space-y-4">
            {medicalRecords.slice(0, 3).map((record) => (
              <div
                key={record.id}
                className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/20 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-emerald-500" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 dark:text-white">
                    {record.title}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(record.date).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {record.description.substring(0, 100)}...
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Prescriptions */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Active Prescriptions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {activePrescriptions.map((prescription) => (
            <div
              key={prescription.id}
              className="p-4 bg-gradient-to-r from-blue-50 to-emerald-50 dark:from-blue-900/10 dark:to-emerald-900/10 rounded-lg border border-blue-200 dark:border-blue-800"
            >
              <div className="flex items-center justify-between mb-2">
                <Pill className="w-5 h-5 text-blue-500" />
                <span className="text-xs bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 px-2 py-1 rounded">
                  Active
                </span>
              </div>
              {prescription.medications.map((med, index) => (
                <div key={index}>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {med.name}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {med.dosage} - {med.frequency}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {med.instructions}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;