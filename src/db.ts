import { User, EWasteSubmission, PickupRequest } from './types';

// Default initial data for simulation
const DEFAULT_USERS: User[] = [
  {
    id: 'user-1',
    name: 'John Doe',
    email: 'user@ewaste.org',
    phone: '+91 98450 12345',
    address: '123 Green Earth Road, Indiranagar, Bengaluru',
    role: 'user',
    rewardPoints: 250,
  },
  {
    id: 'admin-1',
    name: 'Eco Admin',
    email: 'admin@ewaste.org',
    phone: '+91 80 2345 6789',
    address: 'Eco Center Headquarters, 4th Block, Koramangala, Bengaluru',
    role: 'admin',
    rewardPoints: 0,
  }
];

const DEFAULT_SUBMISSIONS: EWasteSubmission[] = [
  {
    id: 'sub-1',
    userId: 'user-1',
    userEmail: 'user@ewaste.org',
    userName: 'John Doe',
    deviceType: 'Laptop',
    brand: 'Apple',
    model: 'MacBook Pro 15"',
    condition: 'damaged',
    weight: 2.1,
    description: 'Swollen battery, screen is cracked and won\'t turn on.',
    status: 'approved',
    pointsAwarded: 150,
    timestamp: '2026-05-18T14:30:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3'
  },
  {
    id: 'sub-2',
    userId: 'user-1',
    userEmail: 'user@ewaste.org',
    userName: 'John Doe',
    deviceType: 'Smartphone',
    brand: 'Samsung',
    model: 'Galaxy S21',
    condition: 'not_working',
    weight: 0.2,
    description: 'Motherboard failure. Screen is in good condition, but device is dead.',
    status: 'approved',
    pointsAwarded: 100,
    timestamp: '2026-05-19T09:15:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3'
  },
  {
    id: 'sub-3',
    userId: 'user-1',
    userEmail: 'user@ewaste.org',
    userName: 'John Doe',
    deviceType: 'CRT Monitor',
    brand: 'Sony',
    model: 'Trinitron 17"',
    condition: 'not_working',
    weight: 15.4,
    description: 'Legacy tube monitor, heavy color distortion, visual tubes failing.',
    status: 'pending',
    pointsAwarded: 0,
    timestamp: '2026-05-20T04:20:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1551645121-d1034da75057?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3'
  },
  {
    id: 'sub-4',
    userId: 'user-2',
    userEmail: 'alice@eco.net',
    userName: 'Alice Smith',
    deviceType: 'Tablet',
    brand: 'Apple',
    model: 'iPad Air 2',
    condition: 'working',
    weight: 0.45,
    description: 'Perfect working condition, upgrading to a newer model.',
    status: 'pending',
    pointsAwarded: 0,
    timestamp: '2026-05-20T05:10:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3'
  }
];

const DEFAULT_PICKUPS: PickupRequest[] = [
  {
    id: 'pick-1',
    userId: 'user-1',
    userEmail: 'user@ewaste.org',
    fullName: 'John Doe',
    address: '12 Green Earth Road, Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    pickupDate: '2026-05-22',
    timeSlot: '09:00 AM - 12:00 PM',
    notes: 'Please buzz apartment 3B. The monitor is bulky.',
    status: 'pending',
    timestamp: '2026-05-19T10:00:00Z'
  },
  {
    id: 'pick-2',
    userId: 'user-1',
    userEmail: 'user@ewaste.org',
    fullName: 'John Doe',
    address: '12 Green Earth Road, Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    pickupDate: '2026-05-15',
    timeSlot: '01:00 PM - 04:00 PM',
    notes: 'Pick up MacBook Pro case.',
    status: 'completed',
    timestamp: '2026-05-12T08:00:00Z'
  }
];

// Helper to initialize local storage
export function initDB() {
  if (typeof window === 'undefined') return;
  
  if (!localStorage.getItem('ewaste_users')) {
    localStorage.setItem('ewaste_users', JSON.stringify(DEFAULT_USERS));
  }
  
  if (!localStorage.getItem('ewaste_submissions')) {
    localStorage.setItem('ewaste_submissions', JSON.stringify(DEFAULT_SUBMISSIONS));
  }
  
  if (!localStorage.getItem('ewaste_pickups')) {
    localStorage.setItem('ewaste_pickups', JSON.stringify(DEFAULT_PICKUPS));
  }
}

// Getters and Setters
export function getUsers(): User[] {
  initDB();
  return JSON.parse(localStorage.getItem('ewaste_users') || '[]');
}

export function saveUsers(users: User[]): void {
  localStorage.setItem('ewaste_users', JSON.stringify(users));
}

export function getSubmissions(): EWasteSubmission[] {
  initDB();
  return JSON.parse(localStorage.getItem('ewaste_submissions') || '[]');
}

export function saveSubmissions(submissions: EWasteSubmission[]): void {
  localStorage.setItem('ewaste_submissions', JSON.stringify(submissions));
}

export function getPickups(): PickupRequest[] {
  initDB();
  return JSON.parse(localStorage.getItem('ewaste_pickups') || '[]');
}

export function savePickups(pickups: PickupRequest[]): void {
  localStorage.setItem('ewaste_pickups', JSON.stringify(pickups));
}

// Helper: Calculate standard recycling points based on weight and condition
export function calculatePoints(deviceType: string, weight: number, condition: string): number {
  let basePoints = 50;
  
  // Type factor
  const lowerType = deviceType.toLowerCase();
  if (lowerType.includes('laptop') || lowerType.includes('computer') || lowerType.includes('pc')) {
    basePoints = 120;
  } else if (lowerType.includes('phone') || lowerType.includes('mobile') || lowerType.includes('smartphone')) {
    basePoints = 80;
  } else if (lowerType.includes('monitor') || lowerType.includes('screen') || lowerType.includes('tv')) {
    basePoints = 100;
  } else if (lowerType.includes('tablet') || lowerType.includes('ipad')) {
    basePoints = 70;
  } else if (lowerType.includes('battery') || lowerType.includes('powerbank')) {
    basePoints = 40;
  }
  
  // Weight multiplier
  const weightFactor = Math.min(1.5, Math.max(0.5, weight / 5)); // cap weight impact between 0.5x and 1.5x
  
  // Condition multiplier
  let conditionMultiplier = 1.0;
  if (condition === 'working') {
    conditionMultiplier = 1.5; // items we can refurbish yield more points
  } else if (condition === 'damaged') {
    conditionMultiplier = 0.7; // heavily damaged parts yield slightly less recycling value
  }
  
  return Math.round(basePoints * weightFactor * conditionMultiplier);
}
