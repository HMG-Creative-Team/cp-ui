import { MapPin, Clock, Building, DollarSign, Heart } from 'lucide-react';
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

interface JobCardProps {
  job: Job;
  isSaved: boolean;
  onToggleSave: () => void;
  viewMode: 'grid';
  onJobTitleClick?: (jobId: number) => void;
}

export function JobCard({ job, isSaved, onToggleSave, onJobTitleClick }: JobCardProps) {
  return (
    <div className={`bg-white rounded-xl border transition-all duration-200 hover:shadow-md ${
      job.featured ? 'border-orange-300' : 'border-gray-200 hover:border-gray-300'
    }`}>
      {job.featured && (
        <div className="bg-orange-50 px-6 py-3 border-b border-orange-200 rounded-t-xl">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
            🔥 Hot Job
          </span>
        </div>
      )}
      
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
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
                  className="min-w-0 truncate cursor-pointer text-left text-lg font-semibold leading-tight text-blue-600 underline-offset-2 transition-colors hover:text-blue-700 hover:underline"
                  aria-label={`View details for ${job.title} position`}
                >
                  {job.title}
                </button>
                {job.instantInterview && (
                  <span className="shrink-0">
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
            <p className="text-gray-600 font-medium text-sm">{job.company}</p>
          </div>
          
          <button
            onClick={onToggleSave}
            className={`p-2 rounded-lg transition-colors ${
              isSaved 
                ? 'bg-red-50 text-red-600' 
                : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
            }`}
          >
            <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Job Info Grid */}
        <div className="grid grid-cols-2 gap-4 mb-5 text-sm">
          <div className="flex items-center text-gray-600">
            <MapPin className="w-4 h-4 mr-2 text-gray-400" />
            <span className="truncate">{job.location}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <DollarSign className="w-4 h-4 mr-2 text-gray-400" />
            <span className="truncate">{job.salary}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Clock className="w-4 h-4 mr-2 text-gray-400" />
            <span>{job.posted}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Building className="w-4 h-4 mr-2 text-gray-400" />
            <span className="truncate">{job.experience}</span>
          </div>
        </div>

        {/* Job Type */}
        <div className="mb-5">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700">
            {job.type}
          </span>
        </div>

        {/* Skills */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-900 mb-3">Skills</h4>
          <div className="flex flex-wrap gap-2">
            {job.skills.slice(0, 4).map((skill, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
              >
                {skill}
              </span>
            ))}
            {job.skills.length > 4 && (
              <span className="text-xs text-gray-500">+{job.skills.length - 4} more</span>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-6 line-clamp-2 leading-relaxed">
          {job.description}
        </p>

        {/* Actions */}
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
    </div>
  );
}