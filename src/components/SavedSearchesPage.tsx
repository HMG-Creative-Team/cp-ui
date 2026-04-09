import { useState } from 'react';
import { Search, MapPin, Briefcase, Clock, Bell, BellOff, Trash2, Calendar, Grid, List } from 'lucide-react';
import { Pagination } from './Pagination';

interface SavedSearch {
  id: number;
  title: string;
  location: string;
  category: string;
  jobType: string;
  lastSearched: string;
  alertsEnabled: boolean;
}

const MOCK_SAVED_SEARCHES: SavedSearch[] = [
  {
    id: 1,
    title: 'Full Stack Developer',
    location: 'Austin, TX',
    category: 'Technology',
    jobType: 'Full-Time',
    lastSearched: 'Dec 29, 2024',
    alertsEnabled: true
  },
  {
    id: 2,
    title: 'Senior Frontend Engineer',
    location: 'San Francisco, CA',
    category: 'Technology',
    jobType: 'Full-Time',
    lastSearched: 'Dec 28, 2024',
    alertsEnabled: false
  },
  {
    id: 3,
    title: 'UX Designer',
    location: 'New York, NY',
    category: 'Creative',
    jobType: 'Contract',
    lastSearched: 'Dec 27, 2024',
    alertsEnabled: true
  },
  {
    id: 4,
    title: 'Data Scientist',
    location: 'Remote',
    category: 'Technology',
    jobType: 'Full-Time',
    lastSearched: 'Dec 26, 2024',
    alertsEnabled: false
  },
  {
    id: 5,
    title: 'Product Manager',
    location: 'Seattle, WA',
    category: 'Management',
    jobType: 'Full-Time',
    lastSearched: 'Dec 25, 2024',
    alertsEnabled: true
  },
  {
    id: 6,
    title: 'DevOps Engineer',
    location: 'Denver, CO',
    category: 'Technology',
    jobType: 'Contract',
    lastSearched: 'Dec 24, 2024',
    alertsEnabled: false
  }
];

export function SavedSearchesPage() {
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>(MOCK_SAVED_SEARCHES);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<'card' | 'list'>(() => {
    const saved = localStorage.getItem('savedSearchesViewMode');
    return (saved as 'card' | 'list') || 'card';
  });
  
  const itemsPerPage = 6;
  const totalPages = Math.ceil(savedSearches.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedSearches = savedSearches.slice(startIndex, startIndex + itemsPerPage);

  const handleViewModeChange = (mode: 'card' | 'list') => {
    setViewMode(mode);
    localStorage.setItem('savedSearchesViewMode', mode);
  };

  const toggleAlerts = (id: number) => {
    setSavedSearches(prev => 
      prev.map(search => 
        search.id === id 
          ? { ...search, alertsEnabled: !search.alertsEnabled }
          : search
      )
    );
  };

  const deleteSearch = (id: number) => {
    setSavedSearches(prev => prev.filter(search => search.id !== id));
    // Adjust current page if needed
    const newTotal = savedSearches.length - 1;
    const newTotalPages = Math.ceil(newTotal / itemsPerPage);
    if (currentPage > newTotalPages && newTotalPages > 0) {
      setCurrentPage(newTotalPages);
    }
  };

  const runSearch = (search: SavedSearch) => {
    console.log('Running search:', search);
    // Navigate to browse jobs page with search parameters
    // This would typically set search parameters and navigate to browse jobs
    window.location.hash = '#browse-jobs';
    // Update last searched date
    setSavedSearches(prev => 
      prev.map(s => 
        s.id === search.id 
          ? { ...s, lastSearched: new Date().toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric', 
              year: 'numeric' 
            })}
          : s
      )
    );
  };

  // Blank state
  if (savedSearches.length === 0) {
    return (
      <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Job Alerts</h1>
          </div>
          
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <div className="text-gray-400 mb-6">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">No Job Alerts Yet</h3>
            <p className="text-gray-600 max-w-md mx-auto leading-relaxed">
              You don't have any job alerts yet. Start a search and save it to get notified of new opportunities!
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">Job Alerts</h1>
            
            {/* View Toggle */}
            <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
              <button
                onClick={() => handleViewModeChange('card')}
                className={`flex items-center px-4 py-2.5 rounded-md text-sm font-medium transition-all duration-200 ${
                  viewMode === 'card'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Grid className="w-4 h-4 mr-1.5" />
                Cards
              </button>
              <button
                onClick={() => handleViewModeChange('list')}
                className={`flex items-center px-4 py-2.5 rounded-md text-sm font-medium transition-all duration-200 ${
                  viewMode === 'list'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <List className="w-4 h-4 mr-1.5" />
                List
              </button>
            </div>
          </div>
        </div>

        {/* Card View */}
        {viewMode === 'card' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {paginatedSearches.map((search) => (
              <div key={search.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:border-gray-300 hover:shadow-sm transition-all duration-200">
                {/* Header with Title and Delete */}
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 leading-tight flex-1 mr-2">
                    {search.title}
                  </h3>
                  <button
                    onClick={() => deleteSearch(search.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-1.5 hover:bg-red-50 rounded-md"
                    title="Delete saved search"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Search Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-gray-600 text-sm font-medium">
                    <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{search.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600 text-sm font-medium">
                    <Briefcase className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{search.category}</span>
                  </div>
                  <div className="flex items-center text-gray-600 text-sm font-medium">
                    <Clock className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{search.jobType}</span>
                  </div>
                  <div className="flex items-center text-gray-600 text-sm font-medium">
                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                    <span>Last Searched: {search.lastSearched}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-4">
                  {/* Search Button */}
                  <button
                    onClick={() => runSearch(search)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 shadow-sm hover:shadow-md"
                  >
                    <Search className="w-4 h-4" />
                    Search
                  </button>

                  {/* Alerts Toggle */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-900">Job Alerts</span>
                    <button
                      onClick={() => toggleAlerts(search.id)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                        search.alertsEnabled
                          ? 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
                          : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                      }`}
                    >
                      {search.alertsEnabled ? (
                        <>
                          <Bell className="w-4 h-4" />
                          On
                        </>
                      ) : (
                        <>
                          <BellOff className="w-4 h-4" />
                          Off
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* List View */}
        {viewMode === 'list' && (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-8 shadow-sm">
            {/* Desktop Table */}
            <div className="hidden lg:block">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Search Name</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Location</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Category</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Type</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Last Searched</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Job Alerts</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {paginatedSearches.map((search, index) => (
                    <tr key={search.id} className={`hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-gray-900 text-sm">{search.title}</div>
                      </td>
                      <td className="px-6 py-4 text-gray-600 text-sm font-medium">{search.location}</td>
                      <td className="px-6 py-4 text-gray-600 text-sm font-medium">{search.category}</td>
                      <td className="px-6 py-4 text-gray-600 text-sm font-medium">{search.jobType}</td>
                      <td className="px-6 py-4 text-gray-600 text-sm font-medium">{search.lastSearched}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => toggleAlerts(search.id)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                            search.alertsEnabled
                              ? 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
                              : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                          }`}
                        >
                          {search.alertsEnabled ? (
                            <>
                              <Bell className="w-4 h-4" />
                              On
                            </>
                          ) : (
                            <>
                              <BellOff className="w-4 h-4" />
                              Off
                            </>
                          )}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => runSearch(search)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow-md"
                          >
                            <Search className="w-4 h-4" />
                            Search
                          </button>
                          <button
                            onClick={() => deleteSearch(search.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-md"
                            title="Delete saved search"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile List */}
            <div className="lg:hidden divide-y divide-gray-200">
              {paginatedSearches.map((search) => (
                <div key={search.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 leading-tight flex-1 mr-2">
                      {search.title}
                    </h3>
                    <button
                      onClick={() => deleteSearch(search.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors p-1.5 hover:bg-red-50 rounded-md"
                      title="Delete saved search"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-medium">Location:</span>
                      <span className="text-gray-900 font-semibold">{search.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-medium">Category:</span>
                      <span className="text-gray-900 font-semibold">{search.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-medium">Type:</span>
                      <span className="text-gray-900 font-semibold">{search.jobType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-medium">Last Searched:</span>
                      <span className="text-gray-900 font-semibold">{search.lastSearched}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold text-gray-900">Job Alerts</span>
                    <button
                      onClick={() => toggleAlerts(search.id)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                        search.alertsEnabled
                          ? 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
                          : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                      }`}
                    >
                      {search.alertsEnabled ? (
                        <>
                          <Bell className="w-4 h-4" />
                          On
                        </>
                      ) : (
                        <>
                          <BellOff className="w-4 h-4" />
                          Off
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    onClick={() => runSearch(search)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 shadow-sm hover:shadow-md"
                  >
                    <Search className="w-4 h-4" />
                    Search
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </main>
    </div>
  );
}