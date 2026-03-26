export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  GYNECOLOGIST = 'GYNECOLOGIST',
  ANESTHETIST = 'ANESTHETIST',
  PEDIATRICIAN = 'PEDIATRICIAN',
  SURGEON = 'SURGEON',
  NURSE = 'NURSE',
  RECEPTIONIST = 'RECEPTIONIST',
  LAB_TECHNICIAN = 'LAB_TECHNICIAN',
  RADIOLOGY_TECHNICIAN = 'RADIOLOGY_TECHNICIAN',
  PHARMACIST = 'PHARMACIST',
  ACCOUNTANT = 'ACCOUNTANT',
  PATIENT = 'PATIENT',
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  hospitalId: string;
}

export interface Patient {
  id: string;
  mrn: string; // Medical Record Number
  firstName: string;
  lastName: string;
  dob: string;
  gender: string;
  phone: string;
  email?: string;
  bloodGroup?: string;
  address?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  dateTime: string;
  status: 'BOOKED' | 'CHECKED_IN' | 'IN_CONSULTATION' | 'COMPLETED' | 'CANCELLED';
  type: string;
}
