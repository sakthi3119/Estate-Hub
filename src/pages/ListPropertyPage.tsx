import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Plus } from 'lucide-react';
import PropertyForm from '../components/property/PropertyForm';
import { useAuth } from '../context/AuthContext';

export default function ListPropertyPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      setShowLoginPrompt(true);
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="text-center">
                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100">
                  <Home className="h-8 w-8 text-emerald-600" />
                </div>
                <h2 className="mt-4 text-2xl font-extrabold text-gray-900">Sign in to list your property</h2>
                <p className="mt-2 text-gray-600">
                  You need to be logged in to list a property. Please sign in or create an account to continue.
                </p>
                <div className="mt-6">
                  <button
                    onClick={() => navigate('/login', { state: { from: '/list-property' } })}
                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                  >
                    <Plus className="-ml-1 mr-2 h-5 w-5" />
                    Sign in / Register
                  </button>
                </div>
                <div className="mt-4">
                  <button
                    onClick={() => navigate('/')}
                    className="text-emerald-600 hover:text-emerald-500 font-medium"
                  >
                    Back to Home
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            List Your Property
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
            Fill in the details below to list your property on our platform
          </p>
        </div>
        
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <PropertyForm />
        </div>
      </div>
    </div>
  );
}
