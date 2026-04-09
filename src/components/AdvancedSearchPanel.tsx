import { useState } from 'react';
import { X, MapPin, Briefcase, Clock, DollarSign, Calendar } from 'lucide-react';

interface AdvancedSearchPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdvancedSearchPanel({ isOpen, onClose }: AdvancedSearchPanelProps) {
  const [locationRadius, setLocationRadius] = useState(25);
  const [category, setCategory] = useState('');
  const [jobType, setJobType] = useState('');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [minSalary, setMinSalary] = useState('');
  const [maxSalary, setMaxSalary] = useState('');
  const [postedDate, setPostedDate] = useState('');

  const handleReset = () => {
    setLocationRadius(25);
    setCategory('');
    setJobType('');
    setRemoteOnly(false);
    setMinSalary('');
    setMaxSalary('');
    setPostedDate('');
  };

  const handleApplyFilters = () => {
    // Apply filters logic would go here
    console.log('Applying filters:', {
      locationRadius,
      category,
      jobType,
      remoteOnly,
      minSalary,
      maxSalary,
      postedDate
    });
  };

  if (!isOpen) return null;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 mt-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Advanced Search</h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Filters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Location Radius */}
        <div className="space-y-3">
          <label className="flex items-center text-sm font-medium text-gray-900">
            <MapPin className="w-4 h-4 mr-2" />
            Search within {locationRadius} miles
          </label>
          <input
            type="range"
            min="5"
            max="100"
            step="5"
            value={locationRadius}
            onChange={(e) => setLocationRadius(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>5 miles</span>
            <span>100 miles</span>
          </div>
        </div>

        {/* Category Dropdown */}
        <div className="space-y-3">
          <label className="flex items-center text-sm font-medium text-gray-900">
            <Briefcase className="w-4 h-4 mr-2" />
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900"
          >
            <option value="">All Categories</option>
            <option value="technology">Technology</option>
            <option value="nursing">Nursing</option>
            <option value="creative">Creative</option>
            <option value="finance">Finance</option>
            <option value="marketing">Marketing</option>
            <option value="sales">Sales</option>
            <option value="education">Education</option>
            <option value="engineering">Engineering</option>
          </select>
        </div>

        {/* Job Type Dropdown */}
        <div className="space-y-3">
          <label className="flex items-center text-sm font-medium text-gray-900">
            <Clock className="w-4 h-4 mr-2" />
            Job Type
          </label>
          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900"
          >
            <option value="">All Types</option>
            <option value="full-time">Full-Time</option>
            <option value="part-time">Part-Time</option>
            <option value="contract">Contract</option>
            <option value="remote">Remote</option>
            <option value="freelance">Freelance</option>
            <option value="internship">Internship</option>
          </select>
        </div>

        {/* Posted Date Filter */}
        <div className="space-y-3">
          <label className="flex items-center text-sm font-medium text-gray-900">
            <Calendar className="w-4 h-4 mr-2" />
            Posted Date
          </label>
          <select
            value={postedDate}
            onChange={(e) => setPostedDate(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900"
          >
            <option value="">Any Time</option>
            <option value="24h">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
          </select>
        </div>
      </div>

      {/* Pay Range */}
      <div className="mb-6">
        <label className="flex items-center text-sm font-medium text-gray-900 mb-3">
          <DollarSign className="w-4 h-4 mr-2" />
          Pay Range
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <input
              type="number"
              placeholder="Min salary"
              value={minSalary}
              onChange={(e) => setMinSalary(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 placeholder-gray-500"
            />
          </div>
          <div>
            <input
              type="number"
              placeholder="Max salary"
              value={maxSalary}
              onChange={(e) => setMaxSalary(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 placeholder-gray-500"
            />
          </div>
        </div>
      </div>

      {/* Remote Only Checkbox */}
      <div className="mb-6">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={remoteOnly}
            onChange={(e) => setRemoteOnly(e.target.checked)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-2 mr-3"
          />
          <span className="text-sm font-medium text-gray-900">Only show remote jobs</span>
        </label>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button
          onClick={handleReset}
          className="text-gray-600 hover:text-gray-800 text-sm font-medium underline"
        >
          Reset All Filters
        </button>
        
        <button
          onClick={handleApplyFilters}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-200 sm:w-auto w-full"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
}