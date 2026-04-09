import React, { useState } from 'react';
import { ArrowLeft, Building, AlertCircle, MapPin, Clock, DollarSign, Users, Heart, ChevronRight, Bell, Upload, Copy, Check } from 'lucide-react';
import { ApplyDropdown } from './ApplyDropdown';

// Social Media Icons
const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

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

interface JobDetailPageProps {
  jobId: number;
  jobs: Job[];
  savedJobs: Set<number>;
  onToggleSave: (jobId: number) => void;
  onBack: () => void;
  onShowSubmitResume?: () => void;
  onLocationClick?: (location: string) => void;
  onShowRecruiterProfile?: (recruiterId: string) => void;
  onJobTitleClick?: (jobId: number) => void;
}

export function JobDetailPage({ 
  jobId, 
  jobs, 
  savedJobs, 
  onToggleSave, 
  onBack, 
  onShowSubmitResume, 
  onLocationClick, 
  onShowRecruiterProfile,
  onJobTitleClick 
}: JobDetailPageProps) {
  const [linkCopied, setLinkCopied] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  
  const job = jobs.find(j => j.id === jobId);
  const isLoggedIn = false; // This should come from your auth context
  const isSaved = job ? savedJobs.has(job.id) : false;

  // Generate job slug from title
  const generateJobSlug = (title: string, id: number) => {
    const slug = title.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    return `/jobs/${slug}-${id}`;
  };

  const handleCopyLink = async () => {
    if (job) {
      const jobUrl = `${window.location.origin}${generateJobSlug(job.title, job.id)}`;
      try {
        await navigator.clipboard.writeText(jobUrl);
        setLinkCopied(true);
        setTimeout(() => setLinkCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy link:', err);
      }
    }
  };

  const handleSocialShare = (platform: string) => {
    if (!job) return;
    
    const jobUrl = `${window.location.origin}${generateJobSlug(job.title, job.id)}`;
    const shareText = `Check out this ${job.title} position at ${job.company}`;
    
    let shareUrl = '';
    switch (platform) {
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(jobUrl)}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(jobUrl)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(jobUrl)}`;
        break;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  };

  const handleJobAlertSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const handleLocationClick = () => {
    if (onLocationClick && job && !job.remote) {
      onLocationClick(job.location);
    }
  };

  // Loading state
  if (!jobs || jobs.length === 0) {
    return (
      <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Loading Job Details...</h3>
            <p className="text-gray-600">Please wait while we fetch the job information.</p>
          </div>
        </main>
      </div>
    );
  }

  // Job not found state
  if (!job) {
    return (
      <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back Button */}
          <div className="mb-6">
            <button
              onClick={onBack}
              className="flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Search Results
            </button>
          </div>
          
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <div className="text-red-400 mb-6">
              <AlertCircle className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Job Not Found</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto leading-relaxed">
              The job you're looking for doesn't exist, has been removed, or the job ID is invalid.
            </p>
            <div className="space-y-3">
              <p className="text-sm text-gray-500">Job ID: {jobId}</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={onBack}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  Back to Job Search
                </button>
                <button
                  onClick={() => window.location.reload()}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  Refresh Page
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <button
            onClick={onBack}
            className="flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Search Results
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content Area (Left Column) */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
              {/* Job Header */}
              <div className="mb-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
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
                          Hot Talent
                        </span>
                      )}
                    </div>
                    <p className="text-xl text-gray-700 font-medium flex items-center mb-4">
                      <Building className="w-5 h-5 mr-2" />
                      {job.company}
                    </p>
                  </div>
                  
                  <button
                    onClick={() => onToggleSave(job.id)}
                    className={`p-3 rounded-lg transition-colors ${
                      isSaved 
                        ? 'bg-red-50 text-red-600' 
                        : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                    }`}
                  >
                    <Heart className={`w-6 h-6 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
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
                  <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors">
                    {job.type}
                  </span>
                </div>
              </div>

              {/* Job Description */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Job Description</h3>
                <div className="prose prose-sm max-w-none text-gray-600">
                  <p className="leading-relaxed mb-4">{job.description}</p>
                  <p className="leading-relaxed mb-4">
                    We are looking for a talented professional to join our dynamic team. This role offers excellent 
                    opportunities for growth and development in a collaborative environment.
                  </p>
                </div>
              </div>

              {/* Key Responsibilities */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Responsibilities</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>Develop and maintain high-quality applications</li>
                  <li>Collaborate with cross-functional teams</li>
                  <li>Participate in code reviews and technical discussions</li>
                  <li>Stay up-to-date with industry best practices</li>
                </ul>
              </div>

              {/* Requirements */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Requirements</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>{job.experience} of relevant experience</li>
                  <li>Strong problem-solving skills</li>
                  <li>Excellent communication abilities</li>
                  <li>Bachelor's degree or equivalent experience</li>
                </ul>
              </div>

              {/* Required Skills */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-3 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors cursor-pointer"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* About Your Recruiter */}
              <div className="mb-8 border-t border-gray-200 pt-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">About Your Recruiter</h3>
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden flex-shrink-0">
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
                    <p className="text-blue-600 text-sm font-medium mb-3">Senior Technical Recruiter</p>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      With over 8 years of experience in tech recruitment, I specialize in connecting talented developers with innovative companies. I'm passionate about understanding both technical skills and cultural fit to ensure the perfect match for long-term success.
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      I work closely with hiring managers at {job.company} to streamline the interview process and provide personalized guidance throughout your application journey.
                    </p>
                    <button 
                      onClick={() => onShowRecruiterProfile?.('sarah-johnson')}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium underline"
                    >
                      View Full Profile
                    </button>
                  </div>
                </div>
              </div>

              {/* Skip the Search - Only for logged out users */}
              {!isLoggedIn && (
                <div className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6">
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
              <div className="border-t border-gray-200 pt-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Related Jobs</h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <button 
                      key={i} 
                      onClick={() => {
                        const mockJobId = i + 100;
                        if (onJobTitleClick) {
                          onJobTitleClick(mockJobId);
                        }
                      }}
                      className="w-full flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer text-left group border border-gray-100"
                    >
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 text-sm group-hover:text-blue-600 transition-colors mb-1">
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
          </div>

          {/* Sidebar (Right Column) */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Primary Actions */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <div className="space-y-4">
                  {/* Primary CTA */}
                  <ApplyDropdown 
                    job={{
                      id: job.id,
                      title: job.title,
                      company: job.company,
                      location: job.location
                    }}
                    fullWidth={true}
                    className="py-4 text-lg font-semibold"
                  />

                  {/* Secondary CTA */}
                  <button 
                    onClick={onShowSubmitResume}
                    className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    <Upload className="w-5 h-5" />
                    Submit Your Resume
                  </button>
                </div>
              </div>

              {/* Job Alerts Signup */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Alerts</h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  Get notified when similar jobs are posted.
                </p>
                
                {isSubscribed ? (
                  <div className="bg-green-100 border border-green-200 rounded-lg p-3 text-center">
                    <span className="text-green-700 font-medium">✓ Successfully subscribed!</span>
                  </div>
                ) : (
                  <form onSubmit={handleJobAlertSignup} className="space-y-3">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900"
                      required
                    />
                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <Bell className="w-4 h-4" />
                      Sign Up for Alerts
                    </button>
                  </form>
                )}
              </div>

              {/* Social Share */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Share This Job</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleSocialShare('linkedin')}
                    className="flex items-center justify-center gap-2 p-3 bg-[#0077B5] hover:bg-[#005885] text-white rounded-lg transition-colors text-sm font-medium"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                    LinkedIn
                  </button>
                  <button
                    onClick={() => handleSocialShare('facebook')}
                    className="flex items-center justify-center gap-2 p-3 bg-[#1877F2] hover:bg-[#166FE5] text-white rounded-lg transition-colors text-sm font-medium"
                  >
                    <FacebookIcon className="w-4 h-4" />
                    Facebook
                  </button>
                  <button
                    onClick={() => handleSocialShare('twitter')}
                    className="flex items-center justify-center gap-2 p-3 bg-black hover:bg-gray-800 text-white rounded-lg transition-colors text-sm font-medium"
                  >
                    <TwitterIcon className="w-4 h-4" />
                    Twitter
                  </button>
                  <button
                    onClick={handleCopyLink}
                    className="flex items-center justify-center gap-2 p-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm font-medium"
                  >
                    {linkCopied ? (
                      <>
                        <Check className="w-4 h-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Link
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}