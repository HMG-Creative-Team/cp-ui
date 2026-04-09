import { useState } from 'react';
import { Search, MapPin, Filter, Clock, DollarSign, Building, Users, Upload, Plus, Minus, X } from 'lucide-react';
import { ApplyDropdown } from './ApplyDropdown';

interface MapSearchPageProps {
  onShowSubmitResume: () => void;
}

const MOCK_MAP_JOBS = [
  {
    id: 1,
    title: 'Senior Software Engineer',
    company: 'TechCorp',
    location: 'Seattle, WA',
    salary: '$140k - $180k',
    posted: '2 days ago',
    coordinates: { lat: 47.6062, lng: -122.3321 }
  },
  {
    id: 2,
    title: 'Product Manager',
    company: 'Amazon',
    location: 'Seattle, WA',
    salary: '$130k - $170k',
    posted: '3 days ago',
    coordinates: { lat: 47.6062, lng: -122.3321 }
  },
  {
    id: 3,
    title: 'Data Scientist',
    company: 'Google',
    location: 'San Francisco, CA',
    salary: '$150k - $190k',
    posted: '1 day ago',
    coordinates: { lat: 37.7749, lng: -122.4194 }
  },
  {
    id: 4,
    title: 'UX Designer',
    company: 'Apple',
    location: 'Cupertino, CA',
    salary: '$120k - $160k',
    posted: '4 days ago',
    coordinates: { lat: 37.3230, lng: -122.0322 }
  },
  {
    id: 5,
    title: 'DevOps Engineer',
    company: 'Microsoft',
    location: 'Redmond, WA',
    salary: '$125k - $165k',
    posted: '5 days ago',
    coordinates: { lat: 47.6740, lng: -122.1215 }
  },
  {
    id: 6,
    title: 'Full Stack Developer',
    company: 'Meta',
    location: 'Menlo Park, CA',
    salary: '$135k - $175k',
    posted: '1 week ago',
    coordinates: { lat: 37.4529, lng: -122.1817 }
  }
];

const LOCATION_CLUSTERS = [
  { city: 'Seattle', state: 'WA', jobCount: 245, lat: 47.6062, lng: -122.3321 },
  { city: 'San Francisco', state: 'CA', jobCount: 189, lat: 37.7749, lng: -122.4194 },
  { city: 'Austin', state: 'TX', jobCount: 156, lat: 30.2672, lng: -97.7431 },
  { city: 'New York', state: 'NY', jobCount: 298, lat: 40.7128, lng: -74.0060 },
  { city: 'Chicago', state: 'IL', jobCount: 134, lat: 41.8781, lng: -87.6298 },
  { city: 'Denver', state: 'CO', jobCount: 98, lat: 39.7392, lng: -104.9903 },
  { city: 'Boston', state: 'MA', jobCount: 167, lat: 42.3601, lng: -71.0589 },
  { city: 'Los Angeles', state: 'CA', jobCount: 223, lat: 34.0522, lng: -118.2437 }
];

export function MapSearchPage({ onShowSubmitResume }: MapSearchPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [radius, setRadius] = useState(25);
  const [category, setCategory] = useState('');
  const [jobType, setJobType] = useState('');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<typeof LOCATION_CLUSTERS[0] | null>(null);
  const [filteredJobs, setFilteredJobs] = useState(MOCK_MAP_JOBS);

  const handleApplyFilters = () => {
    // Filter logic would go here
    console.log('Applying filters:', {
      searchTerm,
      location,
      radius,
      category,
      jobType,
      remoteOnly
    });
  };

  const handleLocationPinClick = (locationCluster: typeof LOCATION_CLUSTERS[0]) => {
    setSelectedLocation(locationCluster);
    // Filter jobs by selected location
    const locationJobs = MOCK_MAP_JOBS.filter(job => 
      job.location.includes(locationCluster.city)
    );
    setFilteredJobs(locationJobs);
  };

  return (
    <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Map Search</h1>
          <p className="text-gray-600 mt-2">Explore job opportunities across the United States</p>
        </div>

        {/* Search Filters */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm mb-8">
          {/* Filter Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center text-blue-600">
              <Filter className="w-5 h-5 mr-2" />
              <span className="font-semibold">Filter Search</span>
            </div>
            <button className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Job Search Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Search className="w-4 h-4 inline mr-2" />
                  What are you looking for?
                </label>
                <input
                  type="text"
                  placeholder="Job title, skills or keywords"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 placeholder-gray-400"
                />
              </div>

              {/* Location Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Where do you want to work?
                </label>
                <input
                  type="text"
                  placeholder="City or State"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 placeholder-gray-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {/* Category Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 bg-white"
                >
                  <option value="">Select Category</option>
                  <option value="technology">Technology</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="finance">Finance</option>
                  <option value="marketing">Marketing</option>
                  <option value="sales">Sales</option>
                </select>
              </div>

              {/* Job Type Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Type
                </label>
                <select
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 bg-white"
                >
                  <option value="">Select Type</option>
                  <option value="full-time">Full-Time</option>
                  <option value="part-time">Part-Time</option>
                  <option value="contract">Contract</option>
                  <option value="freelance">Freelance</option>
                </select>
              </div>

              {/* Remote Toggle */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Are you looking for remote jobs?
                </label>
                <select
                  value={remoteOnly ? 'yes' : 'no'}
                  onChange={(e) => setRemoteOnly(e.target.value === 'yes')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 bg-white"
                >
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                </select>
              </div>
            </div>

            {/* Radius Slider */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Radius
              </label>
              <div className="flex items-center space-x-4">
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="5"
                  value={radius}
                  onChange={(e) => setRadius(Number(e.target.value))}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <span className="text-sm font-medium text-gray-700 min-w-[80px]">{radius} Miles</span>
              </div>
            </div>

            {/* Apply Filters Button */}
            <div className="flex justify-end">
              <button
                onClick={handleApplyFilters}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-semibold transition-all duration-200 shadow-sm hover:shadow-md"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Map */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm mb-8 overflow-hidden">
          <div className="relative bg-gray-50 h-96 overflow-hidden">
            {/* Map Controls */}
            <div className="absolute top-4 left-4 z-20 flex flex-col space-y-2">
              <button className="w-8 h-8 bg-blue-600 hover:bg-blue-700 text-white rounded flex items-center justify-center shadow-md transition-colors">
                <Plus className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 bg-blue-600 hover:bg-blue-700 text-white rounded flex items-center justify-center shadow-md transition-colors">
                <Minus className="w-4 h-4" />
              </button>
            </div>

            {/* US Map SVG */}
            <svg viewBox="0 0 1000 500" className="absolute inset-0 w-full h-full">
              {/* US Map Background */}
              <g fill="#e5e7eb" stroke="#d1d5db" strokeWidth="1">
                {/* Simplified US States */}
                <path d="M200 150 L350 150 L350 200 L200 200 Z" /> {/* WA */}
                <path d="M200 200 L350 200 L350 250 L200 250 Z" /> {/* OR */}
                <path d="M200 250 L350 250 L350 350 L200 350 Z" /> {/* CA */}
                <path d="M350 200 L450 200 L450 300 L350 300 Z" /> {/* NV */}
                <path d="M450 200 L550 200 L550 300 L450 300 Z" /> {/* UT */}
                <path d="M550 200 L650 200 L650 300 L550 300 Z" /> {/* CO */}
                <path d="M350 300 L450 300 L450 350 L350 350 Z" /> {/* AZ */}
                <path d="M450 300 L550 300 L550 350 L450 350 Z" /> {/* NM */}
                <path d="M550 300 L700 300 L700 400 L550 400 Z" fill={selectedLocation?.city === 'Austin' ? '#dbeafe' : '#e5e7eb'} stroke="#2563eb" strokeWidth={selectedLocation?.city === 'Austin' ? '2' : '1'} /> {/* TX */}
                <path d="M650 200 L750 200 L750 300 L650 300 Z" /> {/* KS */}
                <path d="M750 200 L850 200 L850 300 L750 300 Z" /> {/* MO */}
                <path d="M700 150 L800 150 L800 200 L700 200 Z" /> {/* ND */}
                <path d="M700 200 L800 200 L800 250 L700 250 Z" /> {/* SD */}
                <path d="M700 250 L800 250 L800 300 L700 300 Z" /> {/* NE */}
                <path d="M800 150 L900 150 L900 200 L800 200 Z" /> {/* MN */}
                <path d="M800 200 L900 200 L900 250 L800 250 Z" /> {/* IA */}
                <path d="M850 250 L950 250 L950 300 L850 300 Z" /> {/* IL */}
                <path d="M900 150 L950 150 L950 200 L900 200 Z" /> {/* WI */}
                <path d="M900 200 L950 200 L950 250 L900 250 Z" /> {/* IN */}
                <path d="M750 100 L850 100 L850 150 L750 150 Z" /> {/* MT */}
                <path d="M650 100 L750 100 L750 150 L650 150 Z" /> {/* WY */}
                <path d="M550 100 L650 100 L650 150 L550 150 Z" /> {/* ID */}
                <path d="M350 150 L550 150 L550 200 L350 200 Z" /> {/* Northern states */}
                <path d="M950 150 L1000 150 L1000 250 L950 250 Z" /> {/* Eastern states */}
                <path d="M850 300 L950 300 L950 350 L850 350 Z" /> {/* Southern states */}
                <path d="M700 400 L800 400 L800 450 L700 450 Z" /> {/* FL */}
              </g>
            </svg>
            
            {/* Location Pins */}
            <div className="absolute inset-0">
              <div className="relative w-full h-full">
                {LOCATION_CLUSTERS.map((cluster, index) => (
                  <div
                    key={index}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2"
                    style={{
                      left: `${
                        cluster.city === 'Seattle' ? '15%' :
                        cluster.city === 'San Francisco' ? '8%' :
                        cluster.city === 'Los Angeles' ? '12%' :
                        cluster.city === 'Denver' ? '45%' :
                        cluster.city === 'Austin' ? '50%' :
                        cluster.city === 'Chicago' ? '65%' :
                        cluster.city === 'New York' ? '85%' :
                        cluster.city === 'Boston' ? '88%' : '50%'
                      }`,
                      top: `${
                        cluster.city === 'Seattle' ? '25%' :
                        cluster.city === 'San Francisco' ? '45%' :
                        cluster.city === 'Los Angeles' ? '65%' :
                        cluster.city === 'Denver' ? '40%' :
                        cluster.city === 'Austin' ? '75%' :
                        cluster.city === 'Chicago' ? '35%' :
                        cluster.city === 'New York' ? '30%' :
                        cluster.city === 'Boston' ? '25%' : '50%'
                      }`
                    }}
                  >
                    <button
                      onClick={() => handleLocationPinClick(cluster)}
                      className={`w-10 h-10 rounded-full border-2 border-white shadow-lg transition-all duration-200 hover:scale-110 flex items-center justify-center text-xs font-bold ${
                        selectedLocation?.city === cluster.city 
                          ? 'bg-blue-600 text-white scale-110 ring-2 ring-blue-300' 
                          : 'bg-gray-900 text-white hover:bg-gray-800'
                      }`}
                    >
                      {cluster.jobCount > 99 ? '99+' : cluster.jobCount}
                    </button>
                  </div>
                ))}
                
                {/* Selected Location Popup */}
                {selectedLocation && (
                  <div
                    className="absolute bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-30 min-w-[200px]"
                    style={{
                      left: selectedLocation.city === 'Austin' ? '50%' : '50%',
                      top: selectedLocation.city === 'Austin' ? '60%' : '50%',
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center text-blue-600">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span className="font-semibold text-sm">Location: {selectedLocation.city}</span>
                      </div>
                      <button 
                        onClick={() => setSelectedLocation(null)}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center text-blue-600 text-sm">
                      <Search className="w-4 h-4 mr-1" />
                      <span>Open Jobs: {selectedLocation.jobCount}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Close Button */}
            <div className="absolute bottom-4 right-4 z-20">
              <button 
                onClick={() => setSelectedLocation(null)}
                className="bg-white hover:bg-gray-50 text-gray-600 px-3 py-2 rounded-md shadow-md border border-gray-200 text-sm font-medium transition-colors flex items-center"
              >
                <X className="w-4 h-4 mr-1" />
                Close
              </button>
            </div>
          </div>
        </div>

        {/* Open Positions Grid */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Open Positions {selectedLocation && `in ${selectedLocation.city}, ${selectedLocation.state}`}
            </h2>
            <span className="text-gray-600">
              {filteredJobs.length} jobs found
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredJobs.map((job) => (
              <div key={job.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:border-gray-300 hover:shadow-sm transition-all duration-200">
                <button
                  onClick={() => {
                    // For demo purposes, show alert with job info
                    alert(`Viewing details for: ${job.title} at ${job.company}`);
                  }}
                  className="text-lg font-semibold text-gray-900 hover:text-blue-600 mb-2 leading-tight transition-colors text-left"
                  aria-label={`View details for ${job.title} position`}
                >
                  {job.title}
                </button>
                <p className="text-gray-600 font-medium text-sm flex items-center mb-2">
                  <Building className="w-4 h-4 mr-1" />
                  {job.company}
                </p>
                
                <div className="space-y-2 mb-6 text-sm">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <DollarSign className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{job.salary}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="w-4 h-4 mr-2 text-gray-400" />
                    <span>Posted {job.posted}</span>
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

        {/* Footer Callouts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Find Jobs Faster */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Find Jobs Faster</h3>
                <p className="text-gray-700 text-sm mb-5 leading-relaxed font-medium">
                  Login or sign up to create customized job alerts, save your searches, upload your resume and more!
                </p>
                <div className="flex items-center space-x-3">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
                    Sign Up
                  </button>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium underline">
                    Or Login
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Skip the Search */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Upload className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Skip the Search</h3>
                <p className="text-gray-700 text-sm mb-5 leading-relaxed font-medium">
                  Send us your resume, and we'll find the jobs that are the best match for you.
                </p>
                <button 
                  onClick={onShowSubmitResume}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  Submit Your Resume
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}