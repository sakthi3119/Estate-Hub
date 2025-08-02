import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, DollarSign, Bed, Bath, Ruler, Image as ImageIcon, X } from 'lucide-react';
import { propertyTypes } from '../../data/propertyTypes';
import { useProperties } from '../../context/PropertyContext';

const amenitiesList = [
  'Swimming Pool', 'Gym', 'Garden', 'Security System', 'Modern Kitchen',
  'Car Parking', '24/7 Security', 'Power Backup', 'Clubhouse', 'Lift'
];

const locations = [
  'Race Course', 'RS Puram', 'Saibaba Colony', 'Peelamedu', 'Gandhipuram',
  'Avinashi Road', 'Singanallur', 'Saravanampatti', 'Vadavalli', 'Kovaipudur'
];

type PropertyType = 'sale' | 'rent' | 'lease';

interface PropertyFormData {
  title: string;
  description: string;
  type: PropertyType;
  propertyType: string;
  price: string;
  bedrooms: string;
  bathrooms: string;
  area: string;
  location: string;
  address: string;
  features: string[];
  images: File[];
  previewImages: string[];
}

export default function PropertyForm() {
  const navigate = useNavigate();
  const { addProperty } = useProperties();
  const [formData, setFormData] = useState<PropertyFormData>({
    title: '',
    description: '',
    type: 'sale',
    propertyType: 'Apartment',
    price: '',
    bedrooms: '1',
    bathrooms: '1',
    area: '',
    location: '',
    address: '',
    features: [],
    images: [],
    previewImages: []
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFeatureToggle = (feature: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length + formData.images.length > 10) {
      setError('You can upload a maximum of 10 images');
      return;
    }

    const newImages = [...formData.images];
    const newPreviews = [...formData.previewImages];
    
    files.forEach(file => {
      newImages.push(file);
      newPreviews.push(URL.createObjectURL(file));
    });

    setFormData(prev => ({
      ...prev,
      images: newImages,
      previewImages: newPreviews
    }));
  };

  const removeImage = (index: number) => {
    const newImages = [...formData.images];
    const newPreviews = [...formData.previewImages];
    
    // Revoke the object URL to avoid memory leaks
    URL.revokeObjectURL(newPreviews[index]);
    
    newImages.splice(index, 1);
    newPreviews.splice(index, 1);
    
    setFormData(prev => ({
      ...prev,
      images: newImages,
      previewImages: newPreviews
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Basic validation
    if (!formData.title.trim() || !formData.description.trim() || !formData.price || !formData.area || !formData.location) {
      setError('Please fill in all required fields');
      return;
    }
    
    if (formData.images.length === 0) {
      setError('Please upload at least one image');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Convert string values to appropriate types
      const price = parseInt(formData.price.replace(/[^0-9]/g, ''));
      const bedrooms = parseInt(formData.bedrooms);
      const bathrooms = parseInt(formData.bathrooms);
      const area = parseInt(formData.area);
      
      const newProperty = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        location: formData.location + (formData.address ? `, ${formData.address}` : ''),
        price: price,
        type: formData.type as 'sale' | 'rent' | 'lease',
        bedrooms: bedrooms,
        bathrooms: bathrooms,
        area: area,
        features: [...formData.features],
        // In a real app, you would upload the images to a server here
        // For now, we'll use the first uploaded image or a placeholder
        images: formData.previewImages.length > 0 
          ? [formData.previewImages[0]] 
          : ['https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'],
        agentId: 'agent1', // Using a valid agent ID from mock data
        id: '', // This will be set by addProperty
      };
      
      // Add the new property using the context
      const addedProperty = addProperty(newProperty);
      console.log('Added property:', addedProperty);
      
      // Show success message and redirect
      alert('Property listed successfully!');
      navigate('/properties');
    } catch (err) {
      setError('Failed to list property. Please try again.');
      console.error('Error listing property:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">List Your Property</h1>
      
      {error && (
        <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">Basic Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                Property Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                placeholder="E.g., Beautiful 3 BHK Apartment in RS Puram"
                required
              />
            </div>
            
            <div>
              <label htmlFor="propertyType" className="block text-sm font-medium text-gray-700 mb-1">
                Property Type <span className="text-red-500">*</span>
              </label>
              <select
                id="propertyType"
                name="propertyType"
                value={formData.propertyType}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                required
              >
                {propertyTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Listing Type <span className="text-red-500">*</span>
              </label>
              <div className="flex space-x-4">
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    name="type"
                    value="sale"
                    checked={formData.type === 'sale'}
                    onChange={handleChange}
                    className="h-4 w-4 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span className="ml-2 text-gray-700">For Sale</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    name="type"
                    value="rent"
                    checked={formData.type === 'rent'}
                    onChange={handleChange}
                    className="h-4 w-4 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span className="ml-2 text-gray-700">For Rent</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    name="type"
                    value="lease"
                    checked={formData.type === 'lease'}
                    onChange={handleChange}
                    className="h-4 w-4 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span className="ml-2 text-gray-700">For Lease</span>
                </label>
              </div>
            </div>
            
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                Price (₹) <span className="text-red-500">*</span>
              </label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <DollarSign className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="E.g., 7500000"
                  min="0"
                  step="1000"
                  required
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="bedrooms" className="block text-sm font-medium text-gray-700 mb-1">
                Bedrooms
              </label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Bed className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  id="bedrooms"
                  name="bedrooms"
                  value={formData.bedrooms}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  {[1, 2, 3, 4, 5, 6, '7+'].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Bedroom' : 'Bedrooms'}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div>
              <label htmlFor="bathrooms" className="block text-sm font-medium text-gray-700 mb-1">
                Bathrooms
              </label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Bath className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  id="bathrooms"
                  name="bathrooms"
                  value={formData.bathrooms}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  {[1, 2, 3, 4, '5+'].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Bathroom' : 'Bathrooms'}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div>
              <label htmlFor="area" className="block text-sm font-medium text-gray-700 mb-1">
                Area (sq.ft) <span className="text-red-500">*</span>
              </label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Ruler className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="number"
                  id="area"
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="E.g., 1800"
                  min="0"
                  step="1"
                  required
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                Location <span className="text-red-500">*</span>
              </label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Location</option>
                  {locations.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
              Full Address
            </label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              placeholder="Enter full address"
            />
          </div>
          
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              placeholder="Describe your property in detail..."
              required
            />
          </div>
        </div>
        
        {/* Features */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">Features & Amenities</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {amenitiesList.map(amenity => (
              <div key={amenity} className="flex items-center">
                <input
                  type="checkbox"
                  id={`feature-${amenity}`}
                  checked={formData.features.includes(amenity)}
                  onChange={() => handleFeatureToggle(amenity)}
                  className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
                />
                <label htmlFor={`feature-${amenity}`} className="ml-2 text-sm text-gray-700">
                  {amenity}
                </label>
              </div>
            ))}
          </div>
        </div>
        
        {/* Images */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">Property Images</h2>
          <p className="text-sm text-gray-600">
            Upload high-quality images of your property (max 10 images, at least 1 required)
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {/* Image upload button */}
            <div>
              <input
                type="file"
                id="property-images"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
              />
              <label
                htmlFor="property-images"
                className="flex flex-col items-center justify-center h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <div className="text-gray-400">
                  <ImageIcon className="h-8 w-8 mx-auto" />
                </div>
                <span className="mt-2 text-sm text-gray-600 text-center px-2">
                  {formData.images.length > 0 ? 'Add More' : 'Upload Images'}
                </span>
                <span className="text-xs text-gray-500">
                  {formData.images.length}/10
                </span>
              </label>
            </div>
            
            {/* Preview images */}
            {formData.previewImages.map((preview, index) => (
              <div key={index} className="relative group">
                <img
                  src={preview}
                  alt={`Preview ${index + 1}`}
                  className="h-32 w-full object-cover rounded-lg border border-gray-200"
                />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Remove image"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
        
        {/* Submit button */}
        <div className="pt-6 border-t border-gray-200">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full md:w-auto px-8 py-3 rounded-md text-white font-medium ${
              isSubmitting
                ? 'bg-emerald-400 cursor-not-allowed'
                : 'bg-emerald-600 hover:bg-emerald-700'
            } transition-colors`}
          >
            {isSubmitting ? 'Listing Property...' : 'List Property'}
          </button>
        </div>
      </form>
    </div>
  );
}
