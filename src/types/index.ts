export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  type: 'sale' | 'rent' | 'lease';
  bedrooms: number;
  bathrooms: number;
  area: number;
  images: string[];
  description: string;
  features: string[];
  agentId: string;
  createdAt?: string; // ISO date string
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'client' | 'admin';
  avatar?: string;
}

export interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  rating: number;
  properties: number;
}