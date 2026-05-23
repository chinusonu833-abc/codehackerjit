/**
 * Types for the E-Waste Management System
 */

export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  password?: string;
  role: UserRole;
  rewardPoints: number;
}

export type SubmissionStatus = 'pending' | 'approved' | 'rejected';

export interface EWasteSubmission {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  deviceType: string;
  brand: string;
  model: string;
  condition: 'working' | 'not_working' | 'damaged';
  weight: number; // in kg
  description: string;
  imageUrl?: string;
  status: SubmissionStatus;
  pointsAwarded: number;
  timestamp: string;
}

export type PickupStatus = 'pending' | 'completed' | 'cancelled';

export interface PickupRequest {
  id: string;
  userId: string;
  userEmail: string;
  fullName: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  pickupDate: string;
  timeSlot: string;
  notes: string;
  status: PickupStatus;
  timestamp: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}
