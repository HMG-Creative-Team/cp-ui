import React, { useState } from 'react';
import { Search, MapPin, DollarSign, Calendar, Heart, Building, Bell, Users, Upload } from 'lucide-react';
import { ApplyDropdown } from './ApplyDropdown';

interface CategoryPageProps {
  category: string;
  onBrowseJobs: () => void;
  onShowSubmitResume: () => void;
}

const CATEGORY_DATA = {
  'Technology': {
    title: 'Technology',
    description: 'Explore cutting-edge opportunities in software development, data science, cybersecurity, and emerging technologies. Join innovative companies shaping the digital future.',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1200',
    jobs: [
      {
        id: 1,
        title: 'Senior Software Engineer',
        company: 'TechCorp',
        location: 'San Francisco, CA',
        salary: '$140k - $180k',
        posted: '2 days ago'
      },
      {
        id: 2,
        title: 'Data Scientist',
        company: 'DataCorp',
        location: 'Seattle, WA',
        salary: '$130k - $170k',
        posted: '3 days ago'
      },
      {
        id: 3,
        title: 'DevOps Engineer',
        company: 'CloudScale Inc',
        location: 'Remote',
        salary: '$125k - $165k',
        posted: '5 days ago'
      },
      {
        id: 4,
        title: 'Frontend Developer',
        company: 'WebTech',
        location: 'Austin, TX',
        salary: '$110k - $150k',
        posted: '1 week ago'
      },
      {
        id: 5,
        title: 'Machine Learning Engineer',
        company: 'AI Solutions',
        location: 'Boston, MA',
        salary: '$135k - $175k',
        posted: '1 week ago'
      },
      {
        id: 6,
        title: 'Cybersecurity Analyst',
        company: 'SecureTech',
        location: 'Washington, DC',
        salary: '$95k - $135k',
        posted: '2 weeks ago'
      }
    ]
  },
  'Healthcare': {
    title: 'Healthcare',
    description: 'Make a difference in people\'s lives with rewarding careers in nursing, medical technology, healthcare administration, and patient care across diverse healthcare settings.',
    image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=1200',
    jobs: [
      {
        id: 7,
        title: 'Registered Nurse',
        company: 'City General Hospital',
        location: 'Chicago, IL',
        salary: '$65k - $85k',
        posted: '1 day ago'
      },
      {
        id: 8,
        title: 'Travel Nurse',
        company: 'Healthcare Staffing',
        location: 'Multiple Locations',
        salary: '$80k - $120k',
        posted: '2 days ago'
      },
      {
        id: 9,
        title: 'Medical Technologist',
        company: 'Regional Medical Center',
        location: 'Phoenix, AZ',
        salary: '$55k - $75k',
        posted: '4 days ago'
      },
      {
        id: 10,
        title: 'Physical Therapist',
        company: 'Rehab Solutions',
        location: 'Miami, FL',
        salary: '$70k - $90k',
        posted: '6 days ago'
      },
      {
        id: 11,
        title: 'Healthcare Administrator',
        company: 'Metro Health System',
        location: 'Atlanta, GA',
        salary: '$85k - $115k',
        posted: '1 week ago'
      },
      {
        id: 12,
        title: 'Pharmacy Technician',
        company: 'Community Pharmacy',
        location: 'Dallas, TX',
        salary: '$35k - $45k',
        posted: '1 week ago'
      }
    ]
  },
  'Finance': {
    title: 'Finance',
    description: 'Build your career in financial services with opportunities in banking, investment management, financial planning, and fintech innovation.',
    image: 'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=1200',
    jobs: [
      {
        id: 13,
        title: 'Financial Analyst',
        company: 'Investment Group',
        location: 'New York, NY',
        salary: '$75k - $95k',
        posted: '1 day ago'
      },
      {
        id: 14,
        title: 'Senior Accountant',
        company: 'Corporate Finance',
        location: 'Los Angeles, CA',
        salary: '$65k - $85k',
        posted: '3 days ago'
      },
      {
        id: 15,
        title: 'Investment Advisor',
        company: 'Wealth Management',
        location: 'Boston, MA',
        salary: '$90k - $130k',
        posted: '5 days ago'
      },
      {
        id: 16,
        title: 'Risk Manager',
        company: 'Global Bank',
        location: 'Charlotte, NC',
        salary: '$100k - $140k',
        posted: '1 week ago'
      },
      {
        id: 17,
        title: 'Financial Planner',
        company: 'Advisory Services',
        location: 'Denver, CO',
        salary: '$70k - $100k',
        posted: '1 week ago'
      },
      {
        id: 18,
        title: 'Credit Analyst',
        company: 'Regional Bank',
        location: 'Nashville, TN',
        salary: '$55k - $75k',
        posted: '2 weeks ago'
      }
    ]
  }
};

export function CategoryPage({ category = 'Technology', onBrowseJobs, onShowSubmitResume }: CategoryPageProps) {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [savedJobs, setSavedJobs] = useState<Set<number>>(new Set());

  const categoryData = CATEGORY_DATA[category as keyof typeof CATEGORY_DATA] || CATEGORY_DATA.Technology;

  const handleJobAlertSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const toggleSaveJob = (jobId: number) => {
    setSavedJobs(prev => {
      const newSaved = new Set(prev);
      if (newSaved.has(jobId)) {
        newSaved.delete(jobId);
      } else {
        newSaved.add(jobId);
      }
      return newSaved;
    });
  };

  return (
    <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
      {/* Header Banner */}
      <div className="relative h-80 bg-gradient-to-r from-blue-600 to-indigo-700 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
          style={{
            backgroundImage: `url(${categoryData.image})`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-end pb-12">
          <div className="text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{categoryData.title}</h1>
            <button 
              onClick={onBrowseJobs}
              className="inline-flex items-center bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Search className="w-5 h-5 mr-2" />
              Search All {categoryData.title} Jobs
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Description */}
        <div className="mb-12">
          <div className="bg-white rounded-xl border border-gray-200 p-8">
            <p className="text-lg text-gray-700 leading-relaxed">
              {categoryData.description}
            </p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-16">
          {/* Left Column - Job Cards */}
          <div className="lg:col-span-3">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Available {categoryData.title} Positions</h2>
              <p className="text-gray-600">Showing {categoryData.jobs.length} jobs in {categoryData.title}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {categoryData.jobs.map((job) => (
                <div key={job.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:border-gray-300 hover:shadow-sm transition-all duration-200">
                  {/* Header with Title and Heart */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 mr-2">
                      <button
                        onClick={() => {
                          // For demo purposes, navigate to browse jobs with job selection
                          onBrowseJobs();
                        }}
                        className="text-lg font-semibold text-gray-900 hover:text-blue-600 leading-tight mb-1 transition-colors text-left"
                        aria-label={`View details for ${job.title} position`}
                      >
                        {job.title}
                      </button>
                      <p className="text-gray-600 font-medium text-sm flex items-center">
                        <Building className="w-4 h-4 mr-1" />
                        {job.company}
                      </p>
                    </div>
                    <button
                      onClick={() => toggleSaveJob(job.id)}
                      className={`p-1.5 rounded-md transition-colors ${
                        savedJobs.has(job.id)
                          ? 'text-red-500 bg-red-50' 
                          : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                      }`}
                      title="Save job"
                    >
                      <Heart className={`w-5 h-5 ${savedJobs.has(job.id) ? 'fill-current' : ''}`} />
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
                      <span>Posted: {job.posted}</span>
                    </div>
                  </div>

                  {/* Apply Button */}
                  <ApplyDropdown 
                    job={{
                      id: job.id,
                      title: job.title,
                      company: job.company,
                      location: 'Various' // Category page doesn't have specific location per job
                    }}
                    fullWidth={true}
                    className="py-3"
                  />
                </div>
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center mt-8">
              <button 
                onClick={onBrowseJobs}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
              >
                View All {categoryData.title} Jobs
              </button>
            </div>
          </div>

          {/* Right Column - Job Alerts Signup */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6 sticky top-8">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Bell className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Don't Miss Out!</h3>
                  <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                    Get email alerts for new {categoryData.title.toLowerCase()} jobs that match your skills and preferences.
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
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
                      >
                        Sign Up for Alerts
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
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