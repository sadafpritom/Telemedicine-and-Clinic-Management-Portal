import React, { useState, useEffect } from 'react';
import { CreditCard, FileText, Download, Eye, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { getBills, getPrescriptions } from '../../services/mockData';
import { Bill, Prescription } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import LoadingSpinner from '../common/LoadingSpinner';

const BillingPortal: React.FC = () => {
  const { user } = useAuth();
  const [bills, setBills] = useState<Bill[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'bills' | 'prescriptions' | 'insurance'>('bills');
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.id) return;
      
      try {
        const [billsData, prescriptionsData] = await Promise.all([
          getBills(user.id),
          getPrescriptions(user.id)
        ]);
        setBills(billsData);
        setPrescriptions(prescriptionsData);
      } catch (error) {
        console.error('Error fetching billing data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user?.id]);

  if (loading) return <LoadingSpinner />;

  const handleExportClaim = (bill: Bill) => {
    // Mock insurance claim export
    const claimData = {
      claimNumber: bill.insuranceClaim?.claimNumber || `CLM${Date.now()}`,
      patientId: bill.patientId,
      amount: bill.amount,
      coveredAmount: bill.insuranceClaim?.coveredAmount || 0,
      items: bill.items,
      date: bill.date
    };
    
    console.log('Exporting insurance claim:', claimData);
    alert('Insurance claim exported successfully!');
  };

  const totalAmount = bills.reduce((sum, bill) => sum + bill.amount, 0);
  const paidAmount = bills.filter(bill => bill.status === 'paid').reduce((sum, bill) => sum + bill.amount, 0);
  const pendingAmount = bills.filter(bill => bill.status === 'pending').reduce((sum, bill) => sum + bill.amount, 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {user?.role === 'doctor' ? 'Billing & Claims' : 'My Bills & Payments'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {user?.role === 'doctor' 
              ? 'Manage patient billing and insurance claims' 
              : 'View your medical bills and insurance coverage'
            }
          </p>
        </div>
        
        {user?.role === 'doctor' && (
          <button className="flex items-center space-x-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors duration-200">
            <FileText className="w-5 h-5" />
            <span>Generate Invoice</span>
          </button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total Amount
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                ${totalAmount.toFixed(2)}
              </p>
            </div>
            <CreditCard className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Paid
              </p>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                ${paidAmount.toFixed(2)}
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Pending
              </p>
              <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                ${pendingAmount.toFixed(2)}
              </p>
            </div>
            <Clock className="w-8 h-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          {[
            { key: 'bills', label: 'Bills & Invoices', icon: FileText },
            { key: 'prescriptions', label: 'Prescriptions', icon: CreditCard },
            { key: 'insurance', label: 'Insurance Claims', icon: AlertCircle }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as 'bills' | 'prescriptions' | 'insurance')}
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
          {/* Bills Tab */}
          {activeTab === 'bills' && (
            <div className="space-y-6">
              {bills.map((bill) => (
                <div
                  key={bill.id}
                  className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        bill.status === 'paid' ? 'bg-green-100 dark:bg-green-900/20' :
                        bill.status === 'pending' ? 'bg-orange-100 dark:bg-orange-900/20' :
                        'bg-red-100 dark:bg-red-900/20'
                      }`}>
                        <FileText className={`w-6 h-6 ${
                          bill.status === 'paid' ? 'text-green-500' :
                          bill.status === 'pending' ? 'text-orange-500' :
                          'text-red-500'
                        }`} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          Invoice #{bill.id}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Date: {new Date(bill.date).toLocaleDateString()}
                        </p>
                        <p className="text-lg font-medium text-gray-900 dark:text-white mt-1">
                          ${bill.amount.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        bill.status === 'paid' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                          : bill.status === 'pending'
                          ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400'
                          : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                      }`}>
                        {bill.status}
                      </span>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setSelectedBill(bill)}
                          className="p-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors duration-200">
                          <Download className="w-5 h-5" />
                        </button>
                        {user?.role === 'doctor' && bill.insuranceClaim && (
                          <button
                            onClick={() => handleExportClaim(bill)}
                            className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 transition-colors duration-200"
                          >
                            Export Claim
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bill Items */}
                  <div className="mt-4 space-y-2">
                    {bill.items.map((item, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">{item.description}</span>
                        <span className="text-gray-900 dark:text-white font-medium">${item.amount.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Insurance Info */}
                  {bill.insuranceClaim && (
                    <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                      <div className="flex items-center justify-between text-sm">
                        <div>
                          <p className="font-medium text-blue-900 dark:text-blue-100">
                            Insurance Claim: {bill.insuranceClaim.claimNumber}
                          </p>
                          <p className="text-blue-700 dark:text-blue-300">
                            Covered: ${bill.insuranceClaim.coveredAmount.toFixed(2)} • 
                            Status: {bill.insuranceClaim.status}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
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
                      <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/20 rounded-lg flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-emerald-500" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          Prescription Costs
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {new Date(prescription.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        $45.00
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Insurance: $35.00
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {prescription.medications.map((medication, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-600">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {medication.name} ({medication.dosage})
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {medication.duration}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900 dark:text-white">$45.00</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">Copay: $10.00</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Insurance Claims Tab */}
          {activeTab === 'insurance' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-emerald-50 dark:from-blue-900/10 dark:to-emerald-900/10 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Insurance Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Provider</p>
                    <p className="font-medium text-gray-900 dark:text-white">Blue Cross Blue Shield</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Policy Number</p>
                    <p className="font-medium text-gray-900 dark:text-white">BC123456789</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Group Number</p>
                    <p className="font-medium text-gray-900 dark:text-white">GRP001</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Coverage Status</p>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Active
                    </span>
                  </div>
                </div>
              </div>

              {/* Claims History */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Recent Claims
                </h3>
                {bills
                  .filter(bill => bill.insuranceClaim)
                  .map((bill) => (
                    <div
                      key={bill.id}
                      className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white">
                            Claim #{bill.insuranceClaim?.claimNumber}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Submitted: {new Date(bill.date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900 dark:text-white">
                            ${bill.amount.toFixed(2)}
                          </p>
                          <p className="text-sm text-emerald-600 dark:text-emerald-400">
                            Covered: ${bill.insuranceClaim?.coveredAmount.toFixed(2)}
                          </p>
                        </div>
                      </div>
                      <div className="mt-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          bill.insuranceClaim?.status === 'approved'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                            : bill.insuranceClaim?.status === 'submitted'
                            ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                            : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                        }`}>
                          {bill.insuranceClaim?.status}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bill Detail Modal */}
      {selectedBill && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Invoice Details
              </h3>
              <button
                onClick={() => setSelectedBill(null)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Invoice ID</p>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedBill.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Date</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {new Date(selectedBill.date).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                  <span className={`px-2 py-1 rounded text-sm font-medium ${
                    selectedBill.status === 'paid' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                      : 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400'
                  }`}>
                    {selectedBill.status}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Amount</p>
                  <p className="font-medium text-gray-900 dark:text-white text-lg">
                    ${selectedBill.amount.toFixed(2)}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">Items</h4>
                <div className="space-y-2">
                  {selectedBill.items.map((item, index) => (
                    <div key={index} className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                      <span className="text-gray-700 dark:text-gray-300">{item.description}</span>
                      <span className="font-medium text-gray-900 dark:text-white">${item.amount.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {selectedBill.insuranceClaim && (
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Insurance Claim</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-blue-700 dark:text-blue-300">Claim Number</p>
                      <p className="font-medium text-blue-900 dark:text-blue-100">
                        {selectedBill.insuranceClaim.claimNumber}
                      </p>
                    </div>
                    <div>
                      <p className="text-blue-700 dark:text-blue-300">Status</p>
                      <p className="font-medium text-blue-900 dark:text-blue-100">
                        {selectedBill.insuranceClaim.status}
                      </p>
                    </div>
                    <div>
                      <p className="text-blue-700 dark:text-blue-300">Covered Amount</p>
                      <p className="font-medium text-blue-900 dark:text-blue-100">
                        ${selectedBill.insuranceClaim.coveredAmount.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-blue-700 dark:text-blue-300">Patient Responsibility</p>
                      <p className="font-medium text-blue-900 dark:text-blue-100">
                        ${(selectedBill.amount - selectedBill.insuranceClaim.coveredAmount).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end space-x-4 mt-6">
              <button
                onClick={() => setSelectedBill(null)}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              >
                Close
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200">
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillingPortal;