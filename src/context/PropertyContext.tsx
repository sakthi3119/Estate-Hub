import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Property } from '../types';
import { mockProperties } from '../data/mockData';

type PropertyContextType = {
  properties: Property[];
  addProperty: (property: Omit<Property, 'id'>) => Property;
};

const PropertyContext = createContext<PropertyContextType | undefined>(undefined);

export function PropertyProvider({ children }: { children: ReactNode }) {
  // Initialize with mock data and any saved properties from localStorage
  const [properties, setProperties] = useState<Property[]>(() => {
    // Try to load from localStorage first
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('properties');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error('Failed to parse saved properties', e);
        }
      }
    }
    // Fall back to mock data if nothing in localStorage
    return [...mockProperties];
  });

  // Save to localStorage whenever properties change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('properties', JSON.stringify(properties));
    }
  }, [properties]);

  const addProperty = (property: Omit<Property, 'id'>): Property => {
    // Generate a unique ID based on timestamp
    const newId = Date.now().toString();
    
    const newProperty: Property = {
      ...property,
      id: newId,
      agentId: property.agentId || 'agent1',
      images: property.images && property.images.length > 0 
        ? property.images 
        : ['https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'],
      features: property.features || [],
      title: property.title || 'Untitled Property',
      description: property.description || 'No description available',
      location: property.location || 'Location not specified',
      price: property.price || 0,
      type: property.type || 'sale',
      bedrooms: property.bedrooms || 1,
      bathrooms: property.bathrooms || 1,
      area: property.area || 0,
      // Add timestamp for sorting
      createdAt: new Date().toISOString()
    };

    // Add to the beginning of the list
    setProperties(prev => {
      const updated = [newProperty, ...prev];
      return updated;
    });
    
    console.log('Added new property:', newProperty);
    return newProperty;
  };

  return (
    <PropertyContext.Provider value={{ properties, addProperty }}>
      {children}
    </PropertyContext.Provider>
  );
}

export function useProperties() {
  const context = useContext(PropertyContext);
  if (context === undefined) {
    throw new Error('useProperties must be used within a PropertyProvider');
  }
  return context;
}
