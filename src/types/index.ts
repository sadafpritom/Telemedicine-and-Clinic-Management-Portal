export interface User {
  id: string;
  name: string;
  email: string;
  role: 'doctor' | 'patient' | 'admin';
  avatar?: string;
}

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  bloodType?: string;
  allergies: string[];
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  insurance: {
    provider: string;
    policyNumber: string;
    groupNumber: string;
  };
  avatar?: string;
}

export interface Doctor {
  id: string;
  name: string;
  email: string;
  specialty: string;
  licenseNumber: string;
  phone: string;
  avatar?: string;
  rating: number;
  yearsExperience: number;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  time: string;
  duration: number;
  type: 'video' | 'in-person' | 'phone';
  status: 'scheduled' | 'completed' | 'cancelled' | 'in-progress';
  reason: string;
  notes?: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  type: 'consultation' | 'diagnosis' | 'prescription' | 'lab-result';
  title: string;
  description: string;
  attachments?: string[];
}

export interface Prescription {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  medications: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
  }[];
  status: 'active' | 'completed' | 'cancelled';
}

export interface Bill {
  id: string;
  patientId: string;
  doctorId: string;
  appointmentId: string;
  date: string;
  amount: number;
  status: 'pending' | 'paid' | 'overdue';
  items: {
    description: string;
    amount: number;
  }[];
  insuranceClaim?: {
    claimNumber: string;
    status: 'submitted' | 'approved' | 'denied';
    coveredAmount: number;
  };
}