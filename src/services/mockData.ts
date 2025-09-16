import { Patient, Doctor, Appointment, MedicalRecord, Prescription, Bill } from '../types';

export const mockPatients: Patient[] = [
  {
    id: 'pt-1',
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1 (555) 123-4567',
    dateOfBirth: '1985-03-15',
    gender: 'Male',
    bloodType: 'A+',
    allergies: ['Penicillin', 'Shellfish'],
    emergencyContact: {
      name: 'Jane Doe',
      phone: '+1 (555) 987-6543',
      relationship: 'Spouse'
    },
    insurance: {
      provider: 'Blue Cross Blue Shield',
      policyNumber: 'BC123456789',
      groupNumber: 'GRP001'
    },
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: 'pt-2',
    name: 'Emily Johnson',
    email: 'emily.johnson@email.com',
    phone: '+1 (555) 234-5678',
    dateOfBirth: '1992-07-22',
    gender: 'Female',
    bloodType: 'O-',
    allergies: [],
    emergencyContact: {
      name: 'Michael Johnson',
      phone: '+1 (555) 876-5432',
      relationship: 'Brother'
    },
    insurance: {
      provider: 'Aetna',
      policyNumber: 'AET987654321',
      groupNumber: 'GRP002'
    },
    avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150'
  }
];

export const mockDoctors: Doctor[] = [
  {
    id: 'dr-1',
    name: 'Dr. Sarah Wilson',
    email: 'sarah.wilson@clinic.com',
    specialty: 'Internal Medicine',
    licenseNumber: 'MD123456',
    phone: '+1 (555) 111-2222',
    rating: 4.8,
    yearsExperience: 12,
    avatar: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: 'dr-2',
    name: 'Dr. Michael Chen',
    email: 'michael.chen@clinic.com',
    specialty: 'Cardiology',
    licenseNumber: 'MD789012',
    phone: '+1 (555) 333-4444',
    rating: 4.9,
    yearsExperience: 15,
    avatar: 'https://images.pexels.com/photos/6129967/pexels-photo-6129967.jpeg?auto=compress&cs=tinysrgb&w=150'
  }
];

export const mockAppointments: Appointment[] = [
  {
    id: 'apt-1',
    patientId: 'pt-1',
    doctorId: 'dr-1',
    date: '2025-01-16',
    time: '10:00',
    duration: 30,
    type: 'video',
    status: 'scheduled',
    reason: 'Routine checkup'
  },
  {
    id: 'apt-2',
    patientId: 'pt-2',
    doctorId: 'dr-1',
    date: '2025-01-16',
    time: '14:30',
    duration: 45,
    type: 'video',
    status: 'scheduled',
    reason: 'Follow-up consultation'
  },
  {
    id: 'apt-3',
    patientId: 'pt-1',
    doctorId: 'dr-2',
    date: '2025-01-17',
    time: '11:00',
    duration: 60,
    type: 'in-person',
    status: 'scheduled',
    reason: 'Cardiac screening'
  }
];

export const mockMedicalRecords: MedicalRecord[] = [
  {
    id: 'mr-1',
    patientId: 'pt-1',
    doctorId: 'dr-1',
    date: '2025-01-10',
    type: 'consultation',
    title: 'Annual Physical Examination',
    description: 'Patient appears healthy. Vital signs within normal limits. Blood pressure 120/80, heart rate 72 bpm.'
  },
  {
    id: 'mr-2',
    patientId: 'pt-1',
    doctorId: 'dr-1',
    date: '2025-01-05',
    type: 'lab-result',
    title: 'Blood Work Results',
    description: 'Complete blood count and metabolic panel results normal. Cholesterol levels slightly elevated.'
  }
];

export const mockPrescriptions: Prescription[] = [
  {
    id: 'rx-1',
    patientId: 'pt-1',
    doctorId: 'dr-1',
    date: '2025-01-10',
    medications: [
      {
        name: 'Lisinopril',
        dosage: '10mg',
        frequency: 'Once daily',
        duration: '30 days',
        instructions: 'Take with food in the morning'
      }
    ],
    status: 'active'
  }
];

export const mockBills: Bill[] = [
  {
    id: 'bill-1',
    patientId: 'pt-1',
    doctorId: 'dr-1',
    appointmentId: 'apt-1',
    date: '2025-01-10',
    amount: 275.00,
    status: 'paid',
    items: [
      { description: 'Office Visit - Level 3', amount: 200.00 },
      { description: 'Lab Processing Fee', amount: 75.00 }
    ],
    insuranceClaim: {
      claimNumber: 'CLM20250110001',
      status: 'approved',
      coveredAmount: 220.00
    }
  }
];

// Mock API functions
export const getPatients = async (): Promise<Patient[]> => {
  await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay
  return mockPatients;
};

export const getDoctors = async (): Promise<Doctor[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockDoctors;
};

export const getAppointments = async (): Promise<Appointment[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockAppointments;
};

export const getMedicalRecords = async (patientId: string): Promise<MedicalRecord[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockMedicalRecords.filter(record => record.patientId === patientId);
};

export const getPrescriptions = async (patientId: string): Promise<Prescription[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockPrescriptions.filter(prescription => prescription.patientId === patientId);
};

export const getBills = async (patientId: string): Promise<Bill[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockBills.filter(bill => bill.patientId === patientId);
};