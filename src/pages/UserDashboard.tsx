import React, { useState } from 'react';
import { Heart, Eye, MessageSquare, Calendar, Plus, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import PropertyCard from '../components/PropertyCard';
import { mockProperties } from '../data/mockData';

export default function UserDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('saved');

  const savedProperties = mockProperties.slice(0, 3);
  const viewedProperties = mockProperties.slice(1, 4);

  const tabs = [
    { id: 'saved', label: 'Saved Properties', icon: Heart },
    { id: 'viewed', label: 'Recently Viewed', icon: Eye },
    { id: 'inquiries', label: 'My Inquiries', icon: MessageSquare },
    { id: 'tours', label: 'Scheduled Tours', icon: Calendar },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h1 className="text-2xl font-bold text-slate-800">
                  Welcome back, {user?.name}!
                </h1>
                <p className="text-gray-600">Manage your properties and preferences</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              {/* <button className="flex items-center space-x-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors">
                <Plus className="h-4 w-4" />
                <span>List Property</span>
              </button> */}
              <button className="p-2 text-gray-600 hover:text-slate-800 rounded-lg hover:bg-gray-100 transition-colors">
                <Settings className="h-5 w-5" />
              </button>
              <button
                onClick={logout}
                className="p-2 text-gray-600 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Saved Properties</p>
                <p className="text-2xl font-bold text-slate-800">12</p>
              </div>
              <div className="bg-red-100 p-3 rounded-lg">
                <Heart className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Properties Viewed</p>
                <p className="text-2xl font-bold text-slate-800">34</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Eye className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Inquiries</p>
                <p className="text-2xl font-bold text-slate-800">5</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <MessageSquare className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Scheduled Tours</p>
                <p className="text-2xl font-bold text-slate-800">3</p>
              </div>
              <div className="bg-amber-100 p-3 rounded-lg">
                <Calendar className="h-6 w-6 text-amber-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-lg">
          {/* Tabs */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-8 pt-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 pb-4 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-emerald-600 text-emerald-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === 'saved' && (
              <div>
                <h2 className="text-xl font-bold text-slate-800 mb-6">Saved Properties</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {savedProperties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'viewed' && (
              <div>
                <h2 className="text-xl font-bold text-slate-800 mb-6">Recently Viewed</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {viewedProperties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'inquiries' && (
              <div>
                <h2 className="text-xl font-bold text-slate-800 mb-6">My Inquiries</h2>
                <div className="space-y-4">
                  {[1, 2, 3].map((inquiry) => (
                    <div key={inquiry} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-semibold text-slate-800">Modern Luxury Villa</h3>
                          <p className="text-gray-600">Beverly Hills, CA</p>
                        </div>
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                          Active
                        </span>
                      </div>
                      <p className="text-gray-700 mb-4">
                        I'm interested in scheduling a viewing for this property. Please let me know your available times.
                      </p>
                      <div className="flex justify-between items-center text-sm text-gray-500">
                        <span>Sent 2 days ago</span>
                        <span>Agent: Priya Sharma</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'tours' && (
              <div>
                <h2 className="text-xl font-bold text-slate-800 mb-6">Scheduled Tours</h2>
                <div className="space-y-4">
                  {[1, 2, 3].map((tour) => (
                    <div key={tour} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-semibold text-slate-800">Premium Penthouse in Powai</h3>
                          <p className="text-gray-600">Powai, Mumbai</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-slate-800">March 25, 2024</p>
                          <p className="text-sm text-gray-600">2:00 PM</p>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                          <img
                            src="https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop"
                            alt="Agent"
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          <span className="text-gray-700">Sarah Johnson</span>
                        </div>
                        <div className="space-x-3">
                          <button className="text-emerald-600 hover:text-emerald-700 font-medium">
                            Reschedule
                          </button>
                          <button className="text-red-600 hover:text-red-700 font-medium">
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}