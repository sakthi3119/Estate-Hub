import { Property } from '../types';

let properties: Property[] = [
  {
    id: '1',
    title: 'Luxury Villa in Race Course',
    location: 'Race Course, Coimbatore',
    price: 25000000,
    type: 'sale',
    bedrooms: 5,
    bathrooms: 4,
    area: 4500,
    images: [
      'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      'https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    ],
    description: 'Stunning modern villa in the prime Race Course area, featuring high-end finishes, a gourmet kitchen, and a resort-style backyard with pool and spa.',
    features: ['Swimming Pool', 'Car Parking', 'Garden', 'Security System', 'Modern Kitchen', 'Walk-in Wardrobes'],
    agentId: 'agent1'
  },
  {
    id: '2',
    title: 'Premium Apartment in RS Puram',
    location: 'RS Puram, Coimbatore',
    price: 85000,
    type: 'rent',
    bedrooms: 3,
    bathrooms: 2,
    area: 2200,
    images: [
      'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      'https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    ],
    description: 'Luxury apartment in the heart of RS Puram with premium amenities, modern interiors, and excellent connectivity to major city landmarks.',
    features: ['City Views', 'Concierge', 'Gym', 'Terrace Access', 'Modern Kitchen', 'In-house Laundry'],
    agentId: 'agent2'
  },
  {
    id: '3',
    title: 'Spacious Family Home in Saibaba Colony',
    location: 'Saibaba Colony, Coimbatore',
    price: 7500000,
    type: 'sale',
    bedrooms: 4,
    bathrooms: 3,
    area: 3200,
    images: [
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    ],
    description: 'Perfect family home in the peaceful Saibaba Colony with excellent schools, spacious rooms, and a beautiful backyard for entertaining.',
    features: ['Large Backyard', 'Two-wheeler Parking', 'Garden', 'Updated Kitchen', 'Master Suite', 'Storage Room'],
    agentId: 'agent3'
  },
  {
    id: '4',
    title: 'Modern Apartment in Peelamedu',
    location: 'Peelamedu, Coimbatore',
    price: 32000,
    type: 'rent',
    bedrooms: 2,
    bathrooms: 2,
    area: 1800,
    images: [
      'https://images.pexels.com/photos/2082090/pexels-photo-2082090.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      'https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    ],
    description: 'Contemporary apartment in Peelamedu with modern amenities, excellent connectivity to educational institutions and IT parks.',
    features: ['Clubhouse', 'Swimming Pool', 'Gym', '24/7 Security', 'Power Backup', 'Car Parking'],
    agentId: 'agent1'
  },
  {
    id: '5',
    title: 'Heritage Bungalow in R.S. Puram',
    location: 'R.S. Puram, Coimbatore',
    price: 12000000,
    type: 'sale',
    bedrooms: 3,
    bathrooms: 2,
    area: 2800,
    images: [
      'https://images.pexels.com/photos/1571467/pexels-photo-1571467.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    ],
    description: 'Beautifully restored heritage bungalow in the prime R.S. Puram area, featuring original architectural details with modern updates.',
    features: ['Heritage Character', 'Restored Details', 'Modern Updates', 'Garden', 'Car Parking', 'Store Room'],
    agentId: 'agent2'
  },
  {
    id: '6',
    title: 'Hillside Villa in Valparai',
    location: 'Valparai, Near Coimbatore',
    price: 45000,
    type: 'lease',
    bedrooms: 4,
    bathrooms: 3,
    area: 3000,
    images: [
      'https://images.pexels.com/photos/2119714/pexels-photo-2119714.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      'https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    ],
    description: 'Luxury hillside villa in Valparai with stunning views of tea estates, perfect for weekend getaways or peaceful living.',
    features: ['Hillside Views', 'Fireplace', 'Trekking Access', 'Garden', 'Wooden Deck', 'Fully Furnished'],
    agentId: 'agent3'
  }
];

// Function to add a new property
export const addProperty = (property: Omit<Property, 'id'>) => {
  // Ensure required fields have default values
  const newProperty: Property = {
    ...property,
    id: (properties.length + 1).toString(),
    agentId: property.agentId || 'agent1', // Default to agent1 if not provided
    images: property.images && property.images.length > 0 
      ? property.images 
      : ['https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'],
    features: property.features || [],
    // Ensure all required fields have values
    title: property.title || 'Untitled Property',
    description: property.description || 'No description available',
    location: property.location || 'Location not specified',
    price: property.price || 0,
    type: property.type || 'sale',
    bedrooms: property.bedrooms || 1,
    bathrooms: property.bathrooms || 1,
    area: property.area || 0
  };
  
  // Add to the beginning of the array so new properties show up first
  properties = [newProperty, ...properties];
  console.log('New property added:', newProperty);
  return newProperty;
};

// Function to get all properties
export const getProperties = () => [...properties];

// For backward compatibility
export const mockProperties = properties;