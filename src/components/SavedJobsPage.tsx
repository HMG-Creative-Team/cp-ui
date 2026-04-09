import { useState } from 'react';
import { Heart, MapPin, DollarSign, Calendar, Grid, List, Search, Bell, Building } from 'lucide-react';
import { Pagination } from './Pagination';
import { ApplyDropdown } from './ApplyDropdown';

interface SavedJob {
  id: number;
  title: string;
  company: string;
  location: string;
  category: string;
  type: string;
  salary: string;
  dateSaved: string;
}

const MOCK_SAVED_JOBS: SavedJob[] = [
  {
    id: 1,
    title: 'Senior Frontend Developer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    category: 'Technology',
    type: 'Full-Time',
    salary: '$140k - $180k',
    dateSaved: 'Dec 29, 2024'
  },
  {
    id: 2,
    title: 'Full Stack Engineer',
    company: 'StartupXYZ',
    location: 'Austin, TX',
    category: 'Technology',
    type: 'Full-Time',
    salary: '$120k - $160k',
    dateSaved: 'Dec 28, 2024'
  },
  {
    id: 3,
    title: 'UI/UX Designer',
    company: 'DesignStudio',
    location: 'New York, NY',
    category: 'Creative',
    type: 'Full-Time',
    salary: '$90k - $130k',
    dateSaved: 'Dec 27, 2024'
  },
  {
    id: 4,
    title: 'Data Scientist',
    company: 'DataCorp',
    location: 'Seattle, WA',
    category: 'Technology',
    type: 'Full-Time',
    salary: '$130k - $170k',
    dateSaved: 'Dec 26, 2024'
  },
  {
    id: 5,
    title: 'Backend Engineer',
    company: 'APIFirst',
    location: 'Los Angeles, CA',
    category: 'Technology',
    type: 'Full-Time',
    salary: '$125k - $155k',
    dateSaved: 'Dec 25, 2024'
  },
  {
    id: 6,
    title: 'Product Manager',
    company: 'InnovateCorp',
    location: 'Remote',
    category: 'Management',
    type: 'Full-Time',
    salary: '$110k - $150k',
    dateSaved: 'Dec 24, 2024'
  }
];

export function SavedJobsPage() {
  const [savedJobs, setSavedJobs] = useState<SavedJob[]>(MOCK_SAVED_JOBS);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>(() => {
    const saved = localStorage.getItem('savedJobsViewMode');
    return (saved as 'grid' | 'list') || 'grid';
  });
  
  const itemsPerPage = 6;
  const totalPages = Math.ceil(savedJobs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedJobs = savedJobs.slice(startIndex, startIndex + itemsPerPage);

  const handleViewModeChange = (mode: 'grid' | 'list') => {
    setViewMode(mode);
    localStorage.setItem('savedJobsViewMode', mode);
  };

  const removeFromSaved = (id: number) => {
    setSavedJobs(prev => prev.filter(job => job.id !== id));
    // Adjust current page if needed
    const newTotal = savedJobs.length - 1;
    const newTotalPages = Math.ceil(newTotal / itemsPerPage);
    if (currentPage > newTotalPages && newTotalPages > 0) {
      setCurrentPage(newTotalPages);
    }
  };

  // Blank state
  if (savedJobs.length === 0) {
    return (
      <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Saved Jobs</h1>
          </div>
          
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <div className="text-gray-400 mb-6">
              <Heart className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">No Saved Jobs Yet</h3>
            <p className="text-gray-600 max-w-md mx-auto leading-relaxed mb-8">
              You haven't saved any jobs yet. Start browsing and save jobs you're interested in for easy access later!
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
              Search More Jobs
            </button>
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
            <h1 className="text-3xl font-bold text-gray-900">Saved Jobs</h1>
            
            {/* View Toggle */}
            <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
              <button
                onClick={() => handleViewModeChange('grid')}
                className={`flex items-center px-4 py-2.5 rounded-md text-sm font-medium transition-all duration-200 ${
                  viewMode === 'grid'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Grid className="w-4 h-4 mr-1.5" />
                Grid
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

        {/* Grid View */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {paginatedJobs.map((job) => (
              <div key={job.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:border-gray-300 hover:shadow-sm transition-all duration-200">
                {/* Header with Title and Heart */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 mr-2">
                    <h3 className="text-lg font-semibold text-gray-900 leading-tight mb-1">
                      {job.title}
                    </h3>
                    <p className="text-gray-600 font-medium text-sm flex items-center">
                      <Building className="w-4 h-4 mr-1" />
                      {job.company}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromSaved(job.id)}
                    className="text-red-500 hover:text-red-600 transition-colors p-1.5 hover:bg-red-50 rounded-md"
                    title="Remove from saved jobs"
                  >
                    <Heart className="w-5 h-5 fill-current" />
                  </button>
                </div>

                {/* Job Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-gray-600 text-sm font-medium">
                    <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600 text-sm font-medium">
                    <DollarSign className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{job.salary}</span>
                  </div>
                  <div className="flex items-center text-gray-600 text-sm font-medium">
                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                    <span>Saved: {job.dateSaved}</span>
                  </div>
                </div>

                {/* Apply Button */}
                <ApplyDropdown 
                  job={{
                    id: job.id,
                    title: job.title,
                    company: job.company,
                    location: job.location
                  }}
                  fullWidth={true}
                  className="py-3"
                />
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
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Job Title</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Location</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Category</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Type</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Date Saved</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {paginatedJobs.map((job, index) => (
                    <tr key={job.id} className={`hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">{job.title}</div>
                          <div className="text-gray-600 text-xs font-medium">{job.company}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600 text-sm font-medium">{job.location}</td>
                      <td className="px-6 py-4 text-gray-600 text-sm font-medium">{job.category}</td>
                      <td className="px-6 py-4 text-gray-600 text-sm font-medium">{job.type}</td>
                      <td className="px-6 py-4 text-gray-600 text-sm font-medium">{job.dateSaved}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <ApplyDropdown 
                            job={{
                              id: job.id,
                              title: job.title,
                              company: job.company,
                              location: job.location
                            }}
                            className="px-4 py-2 text-sm"
                          />
                          <button
                            onClick={() => removeFromSaved(job.id)}
                            className="text-red-500 hover:text-red-600 transition-colors p-2 hover:bg-red-50 rounded-md"
                            title="Remove from saved jobs"
                          >
                            <Heart className="w-4 h-4 fill-current" />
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
              {paginatedJobs.map((job) => (
                <div key={job.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 mr-2">
                      <h3 className="text-lg font-semibold text-gray-900 leading-tight mb-1">
                        {job.title}
                      </h3>
                      <p className="text-gray-600 text-sm font-medium">{job.company}</p>
                    </div>
                    <button
                      onClick={() => removeFromSaved(job.id)}
                      className="text-red-500 hover:text-red-600 transition-colors p-1.5 hover:bg-red-50 rounded-md"
                      title="Remove from saved jobs"
                    >
                      <Heart className="w-5 h-5 fill-current" />
                    </button>
                  </div>
                  
                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-medium">Location:</span>
                      <span className="text-gray-900 font-semibold">{job.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-medium">Category:</span>
                      <span className="text-gray-900 font-semibold">{job.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-medium">Type:</span>
                      <span className="text-gray-900 font-semibold">{job.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-medium">Date Saved:</span>
                      <span className="text-gray-900 font-semibold">{job.dateSaved}</span>
                    </div>
                  </div>

                  <ApplyDropdown 
                    job={{
                      id: job.id,
                      title: job.title,
                      company: job.company,
                      location: job.location
                    }}
                    fullWidth={true}
                    className="py-3"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mb-8">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2">
            <Search className="w-5 h-5" />
            Search More Jobs
          </button>
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-8 py-4 rounded-lg font-semibold transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center gap-2">
            <Bell className="w-5 h-5" />
            Manage Alerts
          </button>
        </div>
      </main>
    </div>
  );
}