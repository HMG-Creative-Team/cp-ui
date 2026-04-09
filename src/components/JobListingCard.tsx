import type { MouseEvent } from 'react';
import { MapPin, Clock, DollarSign, Heart, Building } from 'lucide-react';
import { ApplyDropdown } from './ApplyDropdown';
import { InstantInterviewPill } from './InstantInterviewPill';

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  experience: string;
  featured: boolean;
  remote: boolean;
  posted: string;
  description: string;
  skills: string[];
  saved: boolean;
  instantInterview?: boolean;
}

interface JobListingCardProps {
  job: Job;
  isSaved: boolean;
  onToggleSave: () => void;
  onSelect: () => void;
  isSelected: boolean;
  onMobileApply: () => void;
  onLocationClick?: (location: string) => void;
  onCategoryClick?: (category: string) => void;
  onJobTitleClick?: (jobId: number) => void;
}

export function JobListingCard({ job, isSaved, onToggleSave, onSelect, isSelected, onMobileApply, onLocationClick, onCategoryClick, onJobTitleClick }: JobListingCardProps) {
  const handleLocationClick = (e: MouseEvent) => {
    e.stopPropagation();
    if (onLocationClick && !job.remote) {
      // Parse location to extract city and state
      const locationParts = job.location.split(', ');
      if (locationParts.length >= 2) {
        onLocationClick(job.location);
      }
    }
  };

  const handleCategoryClick = (e: MouseEvent) => {
    e.stopPropagation();
    if (onCategoryClick) {
      // For this example, we'll derive category from job type or company
      // In a real app, this would come from job data
      const category = job.title.toLowerCase().includes('nurse') ? 'Healthcare' : 
                      job.title.toLowerCase().includes('engineer') || job.title.toLowerCase().includes('developer') ? 'Technology' :
                      job.title.toLowerCase().includes('analyst') || job.title.toLowerCase().includes('financial') ? 'Finance' : 'Technology';
      onCategoryClick(category);
    }
  };

  return (
    <div 
      className={`bg-white rounded-xl border transition-all duration-200 cursor-pointer ${
        job.featured ? 'border-orange-300' : isSelected ? 'border-blue-300 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
      }`}
      onClick={onSelect}
    >
      {job.featured && (
        <div className="bg-orange-50 px-4 py-3 border-b border-orange-200 rounded-t-xl">
          <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-orange-100 text-orange-700 border border-orange-300">
            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
            </svg>
            Hot Jobs
          </span>
        </div>
      )}
      
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-1.5 mb-1">
              <span className="inline-flex min-w-0 max-w-full flex-nowrap items-center gap-1.5">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onJobTitleClick) {
                      onJobTitleClick(job.id);
                    }
                  }}
                  className="min-w-0 truncate text-left text-lg font-semibold leading-tight text-blue-600 underline-offset-2 transition-colors hover:text-blue-700 hover:underline"
                  aria-label={`View details for ${job.title} position`}
                >
                  {job.title}
                </button>
                {job.instantInterview && (
                  <span className="shrink-0" onClick={(e) => e.stopPropagation()}>
                    <InstantInterviewPill />
                  </span>
                )}
              </span>
              {job.remote && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                  Remote
                </span>
              )}
            </div>
            <p className="text-gray-600 font-medium text-sm flex items-center">
              <Building className="w-4 h-4 mr-1" />
              {job.company}
            </p>
          </div>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave();
            }}
            className={`p-2 rounded-lg transition-colors ${
              isSaved 
                ? 'bg-red-50 text-red-600' 
                : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
            }`}
          >
            <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Job Info */}
        <div className="space-y-2 mb-4 text-sm">
          <div className="flex items-center text-gray-600">
            <MapPin className="w-4 h-4 mr-2 text-gray-400" />
            {job.remote ? (
              <span>{job.location}</span>
            ) : (
              <button
                onClick={handleLocationClick}
                className="text-blue-600 hover:text-blue-700 hover:underline transition-colors text-left underline-offset-2"
                aria-label={`View jobs in ${job.location}`}
              >
                {job.location}
              </button>
            )}
          </div>
          <div className="flex items-center text-gray-600">
            <DollarSign className="w-4 h-4 mr-2 text-gray-400" />
            <span>{job.salary}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Clock className="w-4 h-4 mr-2 text-gray-400" />
            <span>{job.posted}</span>
          </div>
        </div>

        {/* Job Type — also opens category browse when a handler is provided */}
        <div className="mb-4">
          {onCategoryClick ? (
            <button
              type="button"
              onClick={handleCategoryClick}
              className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
            >
              {job.type}
            </button>
          ) : (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700">
              {job.type}
            </span>
          )}
        </div>

        {/* Description Preview */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {job.description}
        </p>

        {/* Apply Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            // On mobile, navigate to details page
            if (window.innerWidth < 1024) {
              onMobileApply();
            }
            // On desktop, this would trigger the apply flow
          }}
          className="w-full lg:hidden"
        >
          <ApplyDropdown 
            job={{
              id: job.id,
              title: job.title,
              company: job.company,
              location: job.location
            }}
            fullWidth={true}
            className="text-sm py-2.5"
          />
        </button>
        
        {/* Desktop Apply Button */}
        <div className="hidden lg:block w-full" onClick={(e) => e.stopPropagation()}>
          <ApplyDropdown 
            job={{
              id: job.id,
              title: job.title,
              company: job.company,
              location: job.location
            }}
            fullWidth={true}
            className="text-sm py-2.5"
          />
        </div>
      </div>
    </div>
  );
}