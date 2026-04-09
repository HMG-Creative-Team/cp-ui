import { MapPin, Clock, DollarSign, Building, Users, Heart, Share2, ChevronRight } from 'lucide-react';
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

interface JobDetailsPanelProps {
  job: Job | null;
  isSaved: boolean;
  onToggleSave: () => void;
  isLoggedIn: boolean;
  onShowSubmitResume?: () => void;
  onLocationClick?: (location: string) => void;
  onShowRecruiterProfile?: (recruiterId: string) => void;
  onCategoryClick?: (category: string) => void;
  onJobTitleClick?: (jobId: number) => void;
}

export function JobDetailsPanel({ job, isSaved, onToggleSave, isLoggedIn, onShowSubmitResume, onLocationClick, onShowRecruiterProfile, onCategoryClick, onJobTitleClick }: JobDetailsPanelProps) {
  const handleLocationClick = () => {
    if (onLocationClick && job && !job.remote) {
      onLocationClick(job.location);
    }
  };

  const handleCategoryClick = () => {
    if (onCategoryClick && job) {
      // Derive category from job data
      const category = job.title.toLowerCase().includes('nurse') ? 'Healthcare' : 
                      job.title.toLowerCase().includes('engineer') || job.title.toLowerCase().includes('developer') ? 'Technology' :
                      job.title.toLowerCase().includes('analyst') || job.title.toLowerCase().includes('financial') ? 'Finance' : 'Technology';
      onCategoryClick(category);
    }
  };

  if (!job) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
        <div className="text-gray-400 mb-4">
          <Building className="w-12 h-12 mx-auto" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Job</h3>
        <p className="text-gray-600">Click on a job listing to view details here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Job Details Card */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-1.5 mb-2">
              <span className="inline-flex min-w-0 max-w-full flex-nowrap items-center gap-1.5">
                <h1 className="min-w-0 truncate text-2xl font-bold text-gray-900">{job.title}</h1>
                {job.instantInterview && (
                  <span className="shrink-0">
                    <InstantInterviewPill />
                  </span>
                )}
              </span>
              {job.remote && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
                  Remote
                </span>
              )}
              {job.featured && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
                  </svg>
                  Featured
                </span>
              )}
            </div>
            <p className="text-xl text-gray-700 font-medium flex items-center mb-4">
              <Building className="w-5 h-5 mr-2" />
              {job.company}
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleSave}
              className={`p-3 rounded-lg transition-colors ${
                isSaved 
                  ? 'bg-red-50 text-red-600' 
                  : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
              }`}
            >
              <Heart className={`w-6 h-6 ${isSaved ? 'fill-current' : ''}`} />
            </button>
            <button className="p-3 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors">
              <Share2 className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Job Info Grid */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="space-y-4">
            <div className="flex items-center text-gray-600">
              <MapPin className="w-5 h-5 mr-3 text-gray-400" />
              {job.remote ? (
                <span className="font-medium">{job.location}</span>
              ) : (
                <button
                  onClick={handleLocationClick}
                  className="font-medium text-blue-600 hover:text-blue-700 hover:underline transition-colors text-left"
                >
                  {job.location}
                </button>
              )}
            </div>
            <div className="flex items-center text-gray-600">
              <DollarSign className="w-5 h-5 mr-3 text-gray-400" />
              <span className="font-medium">{job.salary}</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center text-gray-600">
              <Clock className="w-5 h-5 mr-3 text-gray-400" />
              <span className="font-medium">{job.posted}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Users className="w-5 h-5 mr-3 text-gray-400" />
              <span className="font-medium">{job.experience}</span>
            </div>
          </div>
        </div>

        {/* Job Type */}
        <div className="mb-6">
          <button
            onClick={handleCategoryClick}
            className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-50 text-blue-700 hover:bg-blue-100 hover:text-blue-800 transition-colors cursor-pointer"
          >
            {job.type}
          </button>
        </div>

        {/* Apply Button */}
        <div className="mb-6">
          <ApplyDropdown 
            job={{
              id: job.id,
              title: job.title,
              company: job.company,
              location: job.location
            }}
            fullWidth={true}
            className="py-4 text-lg"
          />
        </div>

        {/* Job Description */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Description</h3>
          <div className="prose prose-sm max-w-none text-gray-600">
            <p className="leading-relaxed mb-4">{job.description}</p>
            <p className="leading-relaxed mb-4">
              We are looking for a talented professional to join our dynamic team. This role offers excellent 
              opportunities for growth and development in a collaborative environment.
            </p>
            <h4 className="font-semibold text-gray-900 mb-2">Key Responsibilities:</h4>
            <ul className="list-disc list-inside space-y-1 mb-4">
              <li>Develop and maintain high-quality applications</li>
              <li>Collaborate with cross-functional teams</li>
              <li>Participate in code reviews and technical discussions</li>
              <li>Stay up-to-date with industry best practices</li>
            </ul>
            <h4 className="font-semibold text-gray-900 mb-2">Requirements:</h4>
            <ul className="list-disc list-inside space-y-1">
              <li>{job.experience} of relevant experience</li>
              <li>Strong problem-solving skills</li>
              <li>Excellent communication abilities</li>
              <li>Bachelor's degree or equivalent experience</li>
            </ul>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Required Skills</h3>
          <div className="flex flex-wrap gap-2">
            {job.skills.map((skill, i) => (
              <span
                key={i}
                className="inline-flex items-center px-3 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Recruiter Info */}
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">About Your Recruiter</h3>
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden flex-shrink-0">
              <img 
                src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400" 
                alt="Sarah Johnson - Recruiter" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <button 
                onClick={() => onShowRecruiterProfile?.('sarah-johnson')}
                className="font-semibold text-blue-600 hover:text-blue-700 hover:underline transition-colors mb-1 text-left"
              >
                Sarah Johnson
              </button>
              <p className="text-blue-600 text-sm font-medium mb-2">Senior Technical Recruiter</p>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                With over 8 years of experience in tech recruitment, I specialize in connecting talented developers with innovative companies. I'm passionate about understanding both technical skills and cultural fit to ensure the perfect match for long-term success.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                I work closely with hiring managers at {job.company} to streamline the interview process and provide personalized guidance throughout your application journey.
              </p>
              <div className="mt-4">
                <button 
                  onClick={() => onShowRecruiterProfile?.('sarah-johnson')}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium underline"
                >
                  View Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skip the Search Card - Only for logged out users */}
      {!isLoggedIn && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Skip the Search</h3>
              <p className="text-gray-700 text-sm mb-5 leading-relaxed font-medium">
                Send us your resume, and we'll find the jobs that are the best match for you.
              </p>
              <button 
                onClick={onShowSubmitResume}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-lg"
              >
                Submit Your Resume
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Related Jobs */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Related Jobs</h3>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <button 
              key={i} 
              onClick={() => {
                // For demo purposes, we'll use mock job IDs
                const mockJobId = i + 100; // Generate mock job ID
                if (onJobTitleClick) {
                  onJobTitleClick(mockJobId);
                }
              }}
              className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer text-left group"
              aria-label={`View details for Frontend Developer position`}
            >
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 text-sm group-hover:text-blue-600 transition-colors">
                  Frontend Developer
                </h4>
                <p className="text-gray-600 text-xs">TechCorp • San Francisco, CA</p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}