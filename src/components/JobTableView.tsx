import type { MouseEvent } from 'react';
import { MapPin, DollarSign, Clock, Building, Heart } from 'lucide-react';
import { ApplyDropdown } from './ApplyDropdown';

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
}

interface JobTableViewProps {
  jobs: Job[];
  savedJobs: Set<number>;
  onToggleSave: (jobId: number) => void;
  onJobTitleClick?: (jobId: number) => void;
  onLocationClick?: (location: string) => void;
}

export function JobTableView({ jobs, savedJobs, onToggleSave, onJobTitleClick, onLocationClick }: JobTableViewProps) {
  const handleLocationClick = (e: MouseEvent, job: Job) => {
    e.stopPropagation();
    if (onLocationClick && !job.remote) {
      onLocationClick(job.location);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Job Title</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Company</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Location</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Salary</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Posted</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Skills</th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Save</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Apply</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {jobs.map((job, index) => (
              <tr
                key={job.id}
                className={`group transition-colors hover:bg-blue-50/40 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                } ${job.featured ? 'border-l-4 border-l-orange-400' : ''}`}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onJobTitleClick?.(job.id)}
                      className="font-semibold text-blue-600 hover:text-blue-700 hover:underline text-sm text-left leading-snug transition-colors"
                    >
                      {job.title}
                    </button>
                    {job.featured && (
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-orange-100 text-orange-700 whitespace-nowrap">
                        Hot
                      </span>
                    )}
                    {job.remote && (
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700 whitespace-nowrap">
                        Remote
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{job.experience}</p>
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5 text-sm text-gray-700 font-medium">
                    <Building className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                    {job.company}
                  </div>
                </td>

                <td className="px-6 py-4">
                  {job.remote ? (
                    <div className="flex items-center gap-1.5 text-sm text-gray-600">
                      <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                      {job.location}
                    </div>
                  ) : (
                    <button
                      onClick={(e) => handleLocationClick(e, job)}
                      className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 hover:underline transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                      {job.location}
                    </button>
                  )}
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 text-sm font-medium text-gray-800">
                    <DollarSign className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                    <span className="whitespace-nowrap">{job.salary}</span>
                  </div>
                </td>

                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 whitespace-nowrap">
                    {job.type}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5 text-sm text-gray-500 whitespace-nowrap">
                    <Clock className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                    {job.posted}
                  </div>
                </td>

                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1 max-w-[180px]">
                    {job.skills.slice(0, 3).map((skill, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600"
                      >
                        {skill}
                      </span>
                    ))}
                    {job.skills.length > 3 && (
                      <span className="text-xs text-gray-400 self-center">+{job.skills.length - 3}</span>
                    )}
                  </div>
                </td>

                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => onToggleSave(job.id)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      savedJobs.has(job.id)
                        ? 'text-red-500 bg-red-50'
                        : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                    }`}
                    title={savedJobs.has(job.id) ? 'Remove from saved' : 'Save job'}
                  >
                    <Heart className={`w-4 h-4 ${savedJobs.has(job.id) ? 'fill-current' : ''}`} />
                  </button>
                </td>

                <td className="px-6 py-4">
                  <ApplyDropdown
                    job={{
                      id: job.id,
                      title: job.title,
                      company: job.company,
                      location: job.location,
                    }}
                    className="text-sm py-2 px-3"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile fallback - compact cards */}
      <div className="lg:hidden divide-y divide-gray-100">
        {jobs.map((job) => (
          <div key={job.id} className={`p-4 hover:bg-gray-50 transition-colors ${job.featured ? 'border-l-4 border-l-orange-400' : ''}`}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 mr-2">
                <button
                  onClick={() => onJobTitleClick?.(job.id)}
                  className="font-semibold text-blue-600 hover:text-blue-700 hover:underline text-sm text-left"
                >
                  {job.title}
                </button>
                <div className="flex items-center gap-1.5 mt-0.5 text-xs text-gray-600">
                  <Building className="w-3 h-3 text-gray-400" />
                  {job.company}
                </div>
              </div>
              <button
                onClick={() => onToggleSave(job.id)}
                className={`p-1.5 rounded-lg transition-colors flex-shrink-0 ${
                  savedJobs.has(job.id)
                    ? 'text-red-500 bg-red-50'
                    : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                }`}
              >
                <Heart className={`w-4 h-4 ${savedJobs.has(job.id) ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-1 mb-3 text-xs text-gray-600">
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-gray-400" />
                {job.location}
              </div>
              <div className="flex items-center gap-1">
                <DollarSign className="w-3 h-3 text-gray-400" />
                {job.salary}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-gray-400" />
                {job.posted}
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 w-fit">
                {job.type}
              </span>
            </div>

            <div className="flex flex-wrap gap-1 mb-3">
              {job.skills.slice(0, 3).map((skill, i) => (
                <span key={i} className="px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-600">
                  {skill}
                </span>
              ))}
            </div>

            <ApplyDropdown
              job={{ id: job.id, title: job.title, company: job.company, location: job.location }}
              fullWidth={true}
              className="text-sm py-2"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
