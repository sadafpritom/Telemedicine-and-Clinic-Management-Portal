import React, { useState, useEffect } from 'react';
import { Calendar, Users, Clock, TrendingUp, Phone, Video, FileText, CheckCircle } from 'lucide-react';
import { getAppointments, getPatients, getBills } from '../../services/mockData';
import { Appointment, Patient, Bill } from '../../types';
import LoadingSpinner from '../common/LoadingSpinner';

const DoctorDashboard: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [appointmentsData, patientsData, billsData] = await Promise.all([
          getAppointments(),
          getPatients(),
          getBills('pt-1')
        ]);
        setAppointments(appointmentsData);
        setPatients(patientsData);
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

  const todayAppointments = appointments.filter(apt => apt.date === '2025-01-16');
  const upcomingAppointments = appointments.filter(apt => apt.date > '2025-01-16');
  const totalRevenue = bills.reduce((sum, bill) => sum + bill.amount, 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Doctor Dashboard
        </h1>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Today: {new Date().toLocaleDateString()}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Today's Appointments
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {todayAppointments.length}
              </p>
            </div>
            <Calendar className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total Patients
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {patients.length}
              </p>
            </div>
            <Users className="w-8 h-8 text-emerald-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Upcoming
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {upcomingAppointments.length}
              </p>
            </div>
            <Clock className="w-8 h-8 text-orange-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Revenue
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                ${totalRevenue.toFixed(2)}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Today's Schedule
          </h2>
          <div className="space-y-4">
            {todayAppointments.map((appointment) => {
              const patient = patients.find(p => p.id === appointment.patientId);
              return (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    {patient?.avatar && (
                      <img
                        src={patient.avatar}
                        alt={patient.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {patient?.name}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {appointment.time} - {appointment.reason}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {appointment.type === 'video' && (
                      <Video className="w-5 h-5 text-blue-500" />
                    )}
                    {appointment.type === 'phone' && (
                      <Phone className="w-5 h-5 text-green-500" />
                    )}
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      appointment.status === 'scheduled'
                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                        : 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                    }`}>
                      {appointment.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex flex-col items-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-200">
              <Video className="w-8 h-8 text-blue-500 mb-2" />
              <span className="text-sm font-medium text-blue-700 dark:text-blue-400">
                Start Video Call
              </span>
            </button>

            <button className="flex flex-col items-center p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-colors duration-200">
              <FileText className="w-8 h-8 text-emerald-500 mb-2" />
              <span className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                Write Prescription
              </span>
            </button>

            <button className="flex flex-col items-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors duration-200">
              <Users className="w-8 h-8 text-purple-500 mb-2" />
              <span className="text-sm font-medium text-purple-700 dark:text-purple-400">
                View Patients
              </span>
            </button>

            <button className="flex flex-col items-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors duration-200">
              <CheckCircle className="w-8 h-8 text-orange-500 mb-2" />
              <span className="text-sm font-medium text-orange-700 dark:text-orange-400">
                Complete Notes
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Recent Patients */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Recent Patients
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Patient
                </th>
                <th className="text-left py-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Last Visit
                </th>
                <th className="text-left py-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Condition
                </th>
                <th className="text-left py-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id} className="border-b border-gray-100 dark:border-gray-700/50">
                  <td className="py-3">
                    <div className="flex items-center space-x-3">
                      {patient.avatar && (
                        <img
                          src={patient.avatar}
                          alt={patient.name}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                      )}
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {patient.name}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {patient.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-sm text-gray-600 dark:text-gray-400">
                    Jan 10, 2025
                  </td>
                  <td className="py-3 text-sm text-gray-600 dark:text-gray-400">
                    Routine Checkup
                  </td>
                  <td className="py-3">
                    <button className="text-blue-500 hover:text-blue-700 text-sm font-medium">
                      View Records
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;