import { useState, useMemo, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, Grid, List, X, Bed, Bath, Square } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { useProperties } from '../context/PropertyContext';
import { Property } from '../types';

type SortOption = 'price-asc' | 'price-desc' | 'newest' | 'area-asc' | 'area-desc';
type PropertyType = 'all' | 'sale' | 'rent' | 'lease';

const amenitiesList = [
  'Swimming Pool', 'Gym', 'Garden', 'Security System', 'Modern Kitchen',
  'Car Parking', '24/7 Security', 'Power Backup', 'Clubhouse', 'Lift'
];

const locations = [
  'All Areas', 'Race Course', 'RS Puram', 'Saibaba Colony', 'Peelamedu', 'Gandhipuram',
  'Avinashi Road', 'Singanallur', 'Saravanampatti', 'Vadavalli', 'Kovaipudur'
];

export default function PropertiesPage() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get initial state from URL params
  const searchParams = new URLSearchParams(location.search);
  const initialSearch = searchParams.get('q') || '';
  const initialType = (searchParams.get('type') as PropertyType) || 'all';
  const initialLocation = searchParams.get('location') || 'All Areas';

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [propertyType, setPropertyType] = useState<PropertyType>(initialType);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000000]);
  const [bedrooms, setBedrooms] = useState<number | 'all'>('all');
  const [bathrooms, setBathrooms] = useState<number | 'all'>('all');
  const [areaRange, setAreaRange] = useState<[number, number]>([0, 10000]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedLocation, setSelectedLocation] = useState(initialLocation);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  
  // Update URL when search/filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchTerm) params.set('q', searchTerm);
    if (propertyType !== 'all') params.set('type', propertyType);
    if (selectedLocation !== 'All Areas') params.set('location', selectedLocation);
    
    navigate({ search: params.toString() }, { replace: true });
  }, [searchTerm, propertyType, selectedLocation, navigate]);

  // Get properties from context
  const { properties } = useProperties();

  // Process, filter and sort properties
  const filteredProperties = useMemo(() => {
    // Create a sorted copy of properties (newest first)
    const sortedProperties = [...properties].sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return dateB - dateA; // Newest first
    });
    
    return sortedProperties.filter((property: Property) => {
      // Search term matching (title, location, description, features)
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = 
        property.title.toLowerCase().includes(searchLower) ||
        property.location.toLowerCase().includes(searchLower) ||
        property.description.toLowerCase().includes(searchLower) ||
        property.features.some((feature: string) => feature.toLowerCase().includes(searchLower));
      
      // Property type filter
      const matchesType = propertyType === 'all' || property.type === propertyType;
      
      // Price range filter
      const [minPrice, maxPrice] = priceRange;
      const matchesPrice = property.price >= minPrice && property.price <= maxPrice;
      
      // Bedrooms filter
      const matchesBedrooms = bedrooms === 'all' || property.bedrooms === bedrooms;
      
      // Bathrooms filter
      const matchesBathrooms = bathrooms === 'all' || property.bathrooms === bathrooms;
      
      // Area range filter
      const [minArea, maxArea] = areaRange;
      const matchesArea = property.area >= minArea && property.area <= maxArea;
      
      // Amenities filter
      const matchesAmenities = selectedAmenities.length === 0 || 
        selectedAmenities.every(amenity => property.features.includes(amenity));
      
      // Location filter
      const matchesLocation = selectedLocation === 'All Areas' || 
        property.location.includes(selectedLocation);
      
      return (
        matchesSearch && matchesType && matchesPrice && 
        matchesBedrooms && matchesBathrooms && matchesArea &&
        matchesAmenities && matchesLocation
      );
    }).sort((a: Property, b: Property) => {
      // Sorting logic
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'area-asc':
          return a.area - b.area;
        case 'area-desc':
          return b.area - a.area;
        case 'newest':
        default:
          return 0; // In a real app, you'd sort by date added
      }
    });
  }, [
    searchTerm, propertyType, priceRange, bedrooms, bathrooms, 
    areaRange, selectedAmenities, selectedLocation, sortBy
  ]);
  
  // Toggle amenity selection
  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    );
  };
  
  // Format price for display
  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} L`;
    }
    return `₹${price.toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
            Properties in Coimbatore
          </h1>
          <p className="text-lg text-gray-600">
            {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'} available
          </p>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-slate-800">Filters</h2>
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden text-emerald-600 hover:text-emerald-700"
                >
                  {showFilters ? 'Hide' : 'Show'} Filters
                </button>
              </div>
              
              <div className={`space-y-6 ${!showFilters ? 'hidden lg:block' : ''}`}>
                {/* Location Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    {locations.map(location => (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Property Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                  <div className="space-y-2">
                    {[
                      { value: 'all', label: 'All Types' },
                      { value: 'sale', label: 'For Sale' },
                      { value: 'rent', label: 'For Rent' },
                      { value: 'lease', label: 'For Lease' }
                    ].map((type) => (
                      <label key={type.value} className="flex items-center">
                        <input
                          type="radio"
                          name="propertyType"
                          checked={propertyType === type.value}
                          onChange={() => setPropertyType(type.value as PropertyType)}
                          className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300"
                        />
                        <span className="ml-2 text-gray-700">{type.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range
                  </label>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{formatPrice(priceRange[0])}</span>
                      <span>{formatPrice(priceRange[1])}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="50000000"
                      step="100000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>

                {/* Bedrooms & Bathrooms */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
                    <select
                      value={bedrooms}
                      onChange={(e) => setBedrooms(e.target.value === 'all' ? 'all' : parseInt(e.target.value))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      <option value="all">Any</option>
                      {[1, 2, 3, 4, 5, 6].map(num => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Bedroom' : 'Bedrooms'}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Bathrooms</label>
                    <select
                      value={bathrooms}
                      onChange={(e) => setBathrooms(e.target.value === 'all' ? 'all' : parseInt(e.target.value))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      <option value="all">Any</option>
                      {[1, 2, 3, 4, 5].map(num => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Bathroom' : 'Bathrooms'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Area Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Area (sqft)
                  </label>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{areaRange[0]} sqft</span>
                      <span>{areaRange[1]} sqft</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      step="100"
                      value={areaRange[1]}
                      onChange={(e) => setAreaRange([areaRange[0], parseInt(e.target.value)])}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Amenities</label>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                    {amenitiesList.map((amenity, index) => (
                      <label key={index} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedAmenities.includes(amenity)}
                          onChange={() => toggleAmenity(amenity)}
                          className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-gray-700">{amenity}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Clear Filters Button */}
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setPropertyType('all');
                    setPriceRange([0, 50000000]);
                    setBedrooms('all');
                    setBathrooms('all');
                    setAreaRange([0, 10000]);
                    setSelectedAmenities([]);
                    setSelectedLocation('All Areas');
                  }}
                  className="w-full py-2 px-4 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          </div>

          {/* Property Listings */}
          <div className="flex-1">
            {/* Search and Sort Bar */}
            <div className="bg-white rounded-2xl shadow-lg p-4 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {/* Search */}
                <div className="relative flex-1 max-w-xl">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by property name, location, or feature..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>

                {/* Sort */}
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600 whitespace-nowrap">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                  >
                    <option value="newest">Newest</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="area-asc">Area: Small to Large</option>
                    <option value="area-desc">Area: Large to Small</option>
                  </select>

                  {/* View Toggle */}
                  <div className="hidden sm:flex items-center space-x-1 border border-gray-300 rounded-lg p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-1.5 rounded-md ${viewMode === 'grid' ? 'bg-gray-100 text-emerald-600' : 'text-gray-500 hover:bg-gray-50'}`}
                      title="Grid view"
                    >
                      <Grid className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-1.5 rounded-md ${viewMode === 'list' ? 'bg-gray-100 text-emerald-600' : 'text-gray-500 hover:bg-gray-50'}`}
                      title="List view"
                    >
                      <List className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              {(searchTerm || propertyType !== 'all' || selectedLocation !== 'All Areas' || selectedAmenities.length > 0) && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex flex-wrap gap-2">
                    {searchTerm && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {searchTerm}
                        <button 
                          onClick={() => setSearchTerm('')}
                          className="ml-1.5 inline-flex items-center justify-center h-4 w-4 rounded-full bg-blue-200 text-blue-600 hover:bg-blue-300"
                        >
                          <X className="h-2.5 w-2.5" />
                        </button>
                      </span>
                    )}
                    
                    {propertyType !== 'all' && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {propertyType.charAt(0).toUpperCase() + propertyType.slice(1)}
                        <button 
                          onClick={() => setPropertyType('all')}
                          className="ml-1.5 inline-flex items-center justify-center h-4 w-4 rounded-full bg-green-200 text-green-600 hover:bg-green-300"
                        >
                          <X className="h-2.5 w-2.5" />
                        </button>
                      </span>
                    )}
                    
                    {selectedLocation !== 'All Areas' && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                        {selectedLocation}
                        <button 
                          onClick={() => setSelectedLocation('All Areas')}
                          className="ml-1.5 inline-flex items-center justify-center h-4 w-4 rounded-full bg-purple-200 text-purple-600 hover:bg-purple-300"
                        >
                          <X className="h-2.5 w-2.5" />
                        </button>
                      </span>
                    )}
                    
                    {selectedAmenities.map((amenity, index) => (
                      <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                        {amenity}
                        <button 
                          onClick={() => toggleAmenity(amenity)}
                          className="ml-1.5 inline-flex items-center justify-center h-4 w-4 rounded-full bg-amber-200 text-amber-600 hover:bg-amber-300"
                        >
                          <X className="h-2.5 w-2.5" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Property Grid/List */}
            {filteredProperties.length > 0 ? (
              viewMode === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProperties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredProperties.map((property) => (
                    <div key={property.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                      <div className="md:flex">
                        <div className="md:flex-shrink-0 md:w-1/3">
                          <img
                            className="h-48 w-full object-cover md:h-full"
                            src={property.images[0]}
                            alt={property.title}
                          />
                        </div>
                        <div className="p-6 md:w-2/3">
                          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                            <div>
                              <div className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">
                                For {property.type}
                              </div>
                              <h3 className="text-xl font-semibold text-gray-900 mt-1">
                                {property.title}
                              </h3>
                              <p className="mt-1 text-gray-500">{property.location}</p>
                            </div>
                            <div className="mt-3 sm:mt-0 text-left sm:text-right">
                              <div className="text-2xl font-bold text-gray-900">
                                ₹{property.price.toLocaleString('en-IN')}
                                {property.type === 'rent' && (
                                  <span className="text-sm font-normal text-gray-500">/month</span>
                                )}
                              </div>
                            </div>
                          </div>
                          <p className="mt-3 text-gray-600 line-clamp-2">
                            {property.description}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {property.features.slice(0, 4).map((feature, index) => (
                              <span
                                key={index}
                                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800"
                              >
                                {feature}
                              </span>
                            ))}
                          </div>
                          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                              <span className="flex items-center">
                                <Bed className="h-4 w-4 mr-1" />
                                {property.bedrooms} {property.bedrooms === 1 ? 'Bed' : 'Beds'}
                              </span>
                              <span className="flex items-center">
                                <Bath className="h-4 w-4 mr-1" />
                                {property.bathrooms} {property.bathrooms === 1 ? 'Bath' : 'Baths'}
                              </span>
                              <span className="flex items-center">
                                <Square className="h-4 w-4 mr-1" />
                                {property.area.toLocaleString()} sqft
                              </span>
                            </div>
                            <a
                              href={`/property/${property.id}`}
                              className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                            >
                              View Details
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-gray-100 mb-4">
                  <Search className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No properties found</h3>
                <p className="text-gray-500 mb-6">
                  We couldn't find any properties matching your search. Try adjusting your filters.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setPropertyType('all');
                    setPriceRange([0, 50000000]);
                    setBedrooms('all');
                    setBathrooms('all');
                    setAreaRange([0, 10000]);
                    setSelectedAmenities([]);
                    setSelectedLocation('All Areas');
                  }}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}