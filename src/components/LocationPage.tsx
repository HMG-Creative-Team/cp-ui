import React, { useState } from 'react';
import { MapPin, Search, Play, Building, Users, DollarSign, Calendar, ChevronRight, Bell, Upload } from 'lucide-react';
import { ApplyDropdown } from './ApplyDropdown';

interface LocationPageProps {
  location: string;
  state: string;
  onBrowseJobs: () => void;
  onShowSubmitResume: () => void;
}

const MOCK_LOCATION_JOBS = [
  {
    id: 1,
    title: 'Senior Software Engineer',
    company: 'TechCorp Seattle',
    location: 'Seattle, WA',
    salary: '$140k - $180k',
    posted: '2 days ago'
  },
  {
    id: 2,
    title: 'Product Manager',
    company: 'Amazon',
    location: 'Seattle, WA',
    salary: '$130k - $170k',
    posted: '3 days ago'
  },
  {
    id: 3,
    title: 'UX Designer',
    company: 'Microsoft',
    location: 'Seattle, WA',
    salary: '$110k - $150k',
    posted: '5 days ago'
  },
  {
    id: 4,
    title: 'Data Scientist',
    company: 'Expedia Group',
    location: 'Seattle, WA',
    salary: '$125k - $165k',
    posted: '1 week ago'
  },
  {
    id: 5,
    title: 'DevOps Engineer',
    company: 'Zillow',
    location: 'Seattle, WA',
    salary: '$120k - $160k',
    posted: '1 week ago'
  },
  {
    id: 6,
    title: 'Frontend Developer',
    company: 'Starbucks',
    location: 'Seattle, WA',
    salary: '$100k - $140k',
    posted: '2 weeks ago'
  }
];

const INDUSTRIES = [
  { name: 'Technology', count: 245, icon: '💻' },
  { name: 'Healthcare', count: 189, icon: '🏥' },
  { name: 'Finance', count: 156, icon: '💰' },
  { name: 'Manufacturing', count: 134, icon: '🏭' },
  { name: 'Retail', count: 98, icon: '🛍️' },
  { name: 'Education', count: 87, icon: '🎓' },
  { name: 'Aerospace', count: 76, icon: '✈️' },
  { name: 'Biotechnology', count: 65, icon: '🧬' }
];

export function LocationPage({ location = 'Seattle', state = 'WA', onBrowseJobs, onShowSubmitResume }: LocationPageProps) {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleJobAlertSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const handleIndustryClick = (industry: string) => {
    console.log('Filtering by industry:', industry);
    onBrowseJobs();
  };

  return (
    <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
      {/* Header Image */}
      <div className="relative h-80 bg-gradient-to-r from-blue-600 to-indigo-700 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/2422915/pexels-photo-2422915.jpeg?auto=compress&cs=tinysrgb&w=1200)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-end pb-12">
          <div className="text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{location}, {state}</h1>
            <button 
              onClick={onBrowseJobs}
              className="inline-flex items-center bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Search className="w-5 h-5 mr-2" />
              Search All {location} Jobs
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Left Column - Why Location */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Why {location}?</h2>
              
              {/* Featured Video */}
              <div className="relative mb-6 rounded-xl overflow-hidden bg-gray-100">
                <div 
                  className="aspect-video bg-cover bg-center relative cursor-pointer group"
                  style={{
                    backgroundImage: 'url(https://images.pexels.com/photos/2422915/pexels-photo-2422915.jpeg?auto=compress&cs=tinysrgb&w=800)'
                  }}
                >
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-white transition-colors">
                      <Play className="w-6 h-6 text-gray-900 ml-1" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Descriptive Text */}
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 leading-relaxed mb-4">
                  {location} is a thriving hub of innovation and opportunity, home to some of the world's most influential companies and fastest-growing startups. With its stunning natural beauty, vibrant culture, and booming tech scene, {location} offers an unparalleled quality of life for professionals.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The city boasts a diverse economy spanning technology, healthcare, aerospace, and maritime industries. Major employers like Amazon, Microsoft, Boeing, and Starbucks call {location} home, creating a dynamic job market with opportunities at every career level.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  From the iconic Space Needle to the bustling Pike Place Market, {location} combines urban sophistication with Pacific Northwest charm. The region's commitment to sustainability, innovation, and work-life balance makes it an ideal destination for career growth and personal fulfillment.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Industries Served */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Industries Served</h3>
              <div className="space-y-3">
                {INDUSTRIES.map((industry) => (
                  <button
                    key={industry.name}
                    onClick={() => handleIndustryClick(industry.name)}
                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors text-left group"
                  >
                    <div className="flex items-center">
                      <span className="text-xl mr-3">{industry.icon}</span>
                      <span className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                        {industry.name}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm text-gray-500 mr-2">{industry.count} jobs</span>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Job Alerts Callout */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Bell className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Get {location} Job Alerts</h3>
                  <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                    Be the first to know about new opportunities in {location}. Get personalized job alerts delivered to your inbox.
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

        {/* Open Positions Section */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Open Positions in {location}</h2>
            <button 
              onClick={onBrowseJobs}
              className="text-blue-600 hover:text-blue-700 font-medium underline"
            >
              View All Open Positions
            </button>
          </div>

          {/* Job Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {MOCK_LOCATION_JOBS.map((job) => (
              <div key={job.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:border-gray-300 hover:shadow-sm transition-all duration-200">
                <div className="mb-4">
                  <button
                    onClick={() => {
                      // For demo purposes, navigate to browse jobs
                      onBrowseJobs();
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
                  <p className="text-gray-600 text-sm flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {job.location}
                  </p>
                </div>

                <div className="space-y-2 mb-6 text-sm">
                  <div className="flex items-center text-gray-600">
                    <DollarSign className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{job.salary}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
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

          {/* View All Button */}
          <div className="text-center">
            <button 
              onClick={onBrowseJobs}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg inline-flex items-center gap-2"
            >
              View All Open Positions
              <ChevronRight className="w-5 h-5" />
            </button>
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