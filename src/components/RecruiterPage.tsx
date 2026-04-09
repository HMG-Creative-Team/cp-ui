import { Mail, Phone, Calendar, Star, MapPin, Briefcase, Building, ChevronRight, Play, Users, Upload, ExternalLink } from 'lucide-react';
import { ApplyDropdown } from './ApplyDropdown';

// Official Social Media Brand Icons as SVG Components
const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

// Affiliation icon component
const AffiliationIcon = ({ type, className }: { type: string; className?: string }) => {
  const iconProps = { className: className || "w-6 h-6", fill: "currentColor", viewBox: "0 0 20 20" };
  
  switch (type) {
    case 'building':
      return (
        <svg {...iconProps}>
          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
        </svg>
      );
    case 'chart':
      return (
        <svg {...iconProps}>
          <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
        </svg>
      );
    case 'users':
      return (
        <svg {...iconProps}>
          <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
        </svg>
      );
    default:
      return (
        <svg {...iconProps}>
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
      );
  }
};

interface RecruiterPageProps {
  recruiterId: string;
  onBrowseJobs: () => void;
  onShowSubmitResume: () => void;
}

// Mock data with optional fields to demonstrate modular design
const MOCK_RECRUITER_DATA = {
  id: 'sarah-johnson',
  name: 'Sarah Johnson',
  title: 'Senior Technical Recruiter',
  email: 'sarah.johnson@company.com',
  phone: '+1 (555) 123-4567', // Optional - can be null/undefined
  avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
  bannerImage: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200',
  glassdoorRating: 4.8, // Optional - can be null/undefined
  reviewCount: 127, // Optional - can be null/undefined
  linkedIn: 'https://linkedin.com/in/sarahjohnson',
  twitter: 'https://twitter.com/sarahjohnson',
  bio: 'With over 8 years of experience in technical recruitment, I specialize in connecting talented developers and engineers with innovative companies in the Pacific Northwest. My approach focuses on understanding both technical skills and cultural fit to ensure long-term success for both candidates and employers.', // Optional
  hasVideo: true, // Optional - controls video display
  specialties: {
    locations: ['Seattle, WA', 'Portland, OR', 'San Francisco, CA', 'Remote'],
    industries: ['Technology', 'Software Development', 'Fintech', 'Healthcare Tech'],
    jobCategories: ['Software Engineering', 'DevOps', 'Data Science', 'Product Management']
  }, // Optional - can be null/undefined
  affiliations: [
    { name: 'Society for Human Resource Management', logo: 'building' },
    { name: 'Staffing Industry Analysts', logo: 'chart' },
    { name: 'National Association of Personnel Services', logo: 'users' }
  ], // Optional - can be null/undefined
  testimonial: {
    text: "Sarah was instrumental in helping me find my dream job. Her deep understanding of the tech industry and personalized approach made all the difference. She guided me through every step of the process.",
    author: 'Michael Chen',
    position: 'Senior Software Engineer at TechCorp'
  } // Optional - can be null/undefined
};

// Optional jobs data
const MOCK_RECRUITER_JOBS = [ // Can be empty array or null
  {
    id: 1,
    title: 'Senior React Developer',
    company: 'TechCorp',
    location: 'Seattle, WA',
    salary: '$140k - $180k',
    posted: '2 days ago'
  },
  {
    id: 2,
    title: 'DevOps Engineer',
    company: 'CloudScale Inc',
    location: 'Remote',
    salary: '$130k - $170k',
    posted: '5 days ago'
  },
  {
    id: 3,
    title: 'Product Manager',
    company: 'InnovateCorp',
    location: 'San Francisco, CA',
    salary: '$120k - $160k',
    posted: '1 week ago'
  },
  {
    id: 4,
    title: 'Data Scientist',
    company: 'DataCorp',
    location: 'Portland, OR',
    salary: '$125k - $165k',
    posted: '1 week ago'
  }
];

// Optional blog posts data
const MOCK_BLOG_POSTS = [ // Can be empty array or null
  {
    id: 1,
    title: 'Top 5 Skills Every Software Engineer Needs in 2024',
    excerpt: 'The tech landscape is evolving rapidly. Here are the essential skills that will set you apart in the competitive software engineering market.',
    date: 'Dec 15, 2024',
    readTime: '5 min read'
  },
  {
    id: 2,
    title: 'Navigating Remote Work Interviews: A Complete Guide',
    excerpt: 'Remote work is here to stay. Learn how to ace your virtual interviews and stand out in the remote job market.',
    date: 'Dec 10, 2024',
    readTime: '7 min read'
  },
  {
    id: 3,
    title: 'Salary Negotiation Tips for Tech Professionals',
    excerpt: 'Maximize your earning potential with these proven strategies for negotiating your tech salary and benefits package.',
    date: 'Dec 5, 2024',
    readTime: '6 min read'
  }
];

export function RecruiterPage({ recruiterId, onBrowseJobs, onShowSubmitResume }: RecruiterPageProps) {
  void recruiterId; // Reserved for wiring to API: fetch recruiter by id
  const recruiter = MOCK_RECRUITER_DATA;

  const handleSpecialtyClick = (specialty: string, type: 'location' | 'industry' | 'category') => {
    console.log(`Filtering by ${type}:`, specialty);
    onBrowseJobs();
  };

  const handleScheduleCall = () => {
    window.open('https://calendly.com/sarah-johnson', '_blank');
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) 
            ? 'text-yellow-400 fill-current' 
            : i < rating 
            ? 'text-yellow-400 fill-current opacity-50' 
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
      {/* Clean Header Banner */}
      <div className="relative bg-white">
        {/* Background Image with Overlay */}
        <div className="relative h-80 overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${recruiter.bannerImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/70 to-indigo-700/70" />
        </div>
        
        {/* Profile Card */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative -mt-20 pb-8">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
              <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-8">
                {/* Profile Photo */}
                <div className="flex-shrink-0 mb-6 lg:mb-0">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-lg bg-white">
                    <img 
                      src={recruiter.avatar} 
                      alt={recruiter.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                {/* Profile Info */}
                <div className="flex-1">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex-1 mb-6 lg:mb-0">
                      <h1 className="text-3xl font-bold text-gray-900 mb-2">{recruiter.name}</h1>
                      <p className="text-lg text-blue-600 font-semibold mb-4">{recruiter.title}</p>
                      
                      {/* Contact Info */}
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                        <a 
                          href={`mailto:${recruiter.email}`}
                          className="flex items-center text-gray-600 hover:text-blue-600 transition-colors group"
                        >
                          <div className="w-8 h-8 bg-blue-50 group-hover:bg-blue-100 rounded-lg flex items-center justify-center mr-3 transition-colors">
                            <Mail className="w-4 h-4 text-blue-600" />
                          </div>
                          <span className="font-medium text-sm">{recruiter.email}</span>
                        </a>
                        {recruiter.phone && (
                          <a 
                            href={`tel:${recruiter.phone}`}
                            className="flex items-center text-gray-600 hover:text-blue-600 transition-colors group"
                          >
                            <div className="w-8 h-8 bg-blue-50 group-hover:bg-blue-100 rounded-lg flex items-center justify-center mr-3 transition-colors">
                              <Phone className="w-4 h-4 text-blue-600" />
                            </div>
                            <span className="font-medium text-sm">{recruiter.phone}</span>
                          </a>
                        )}
                      </div>
                      
                      {/* Social Links */}
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-gray-700 mr-2">Connect:</span>
                        <a 
                          href={recruiter.linkedIn}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 bg-[#0077B5] hover:bg-[#005885] text-white rounded-lg flex items-center justify-center transition-all duration-200 shadow-sm hover:shadow-md"
                          title="LinkedIn"
                        >
                          <LinkedInIcon className="w-4 h-4" />
                        </a>
                        <a 
                          href={recruiter.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 bg-black hover:bg-gray-800 text-white rounded-lg flex items-center justify-center transition-all duration-200 shadow-sm hover:shadow-md"
                          title="Twitter"
                        >
                          <TwitterIcon className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                    
                    {/* Right Side Actions */}
                    <div className="flex flex-col items-start lg:items-end space-y-4">
                      {/* Rating - Only show if reviews exist */}
                      {recruiter.glassdoorRating && recruiter.reviewCount && (
                        <div className="flex items-center bg-green-50 border border-green-200 rounded-lg px-4 py-2">
                          <div className="flex items-center mr-3">
                            {renderStars(recruiter.glassdoorRating)}
                          </div>
                          <div className="text-sm">
                            <div className="font-bold text-gray-900">{recruiter.glassdoorRating}</div>
                            <div className="text-gray-600">({recruiter.reviewCount} reviews)</div>
                          </div>
                        </div>
                      )}
                      
                      {/* CTA Button */}
                      <button 
                        onClick={handleScheduleCall}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-lg"
                      >
                        <Calendar className="w-4 h-4" />
                        Schedule a Call
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* About Section - Only show if bio exists */}
        {recruiter.bio && (
          <div className="mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Bio */}
              <div className={`${recruiter.hasVideo ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
                <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">About {recruiter.name.split(' ')[0]}</h2>
                  
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed text-lg mb-6">
                      {recruiter.bio}
                    </p>
                    
                    {/* Key Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose">
                      <div className="text-center p-6 bg-blue-50 rounded-xl border border-blue-100">
                        <div className="text-3xl font-bold text-blue-600 mb-2">8+</div>
                        <div className="text-sm font-medium text-gray-700">Years Experience</div>
                      </div>
                      <div className="text-center p-6 bg-green-50 rounded-xl border border-green-100">
                        <div className="text-3xl font-bold text-green-600 mb-2">500+</div>
                        <div className="text-sm font-medium text-gray-700">Successful Placements</div>
                      </div>
                      <div className="text-center p-6 bg-purple-50 rounded-xl border border-purple-100">
                        <div className="text-3xl font-bold text-purple-600 mb-2">95%</div>
                        <div className="text-sm font-medium text-gray-700">Client Satisfaction</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Video (if available) */}
              {recruiter.hasVideo && (
                <div className="lg:col-span-1">
                  <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Meet {recruiter.name.split(' ')[0]}</h3>
                    
                    {/* Featured Video */}
                    <div className="relative rounded-xl overflow-hidden bg-gray-100 shadow-sm">
                      <div 
                        className="aspect-video bg-cover bg-center relative cursor-pointer group transition-transform hover:scale-[1.02]"
                        style={{ backgroundImage: `url(${recruiter.bannerImage})` }}
                      >
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                          <div className="w-16 h-16 bg-white/95 rounded-full flex items-center justify-center group-hover:bg-white group-hover:scale-110 transition-all duration-300 shadow-lg">
                            <Play className="w-6 h-6 text-blue-600 ml-1" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Specialties Section - Only show if specialties exist */}
        {recruiter.specialties && (
          <div className="mb-16">
            <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">{recruiter.name.split(' ')[0]}'s Specialties</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Locations */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center text-lg">
                    <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                    Locations
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {recruiter.specialties.locations.map((location, index) => (
                      <button
                        key={index}
                        onClick={() => handleSpecialtyClick(location, 'location')}
                        className="inline-flex items-center px-3 py-2 rounded-full text-sm font-medium bg-blue-50 text-blue-700 hover:bg-blue-100 hover:text-blue-800 transition-colors border border-blue-200"
                      >
                        {location}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Industries */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center text-lg">
                    <Building className="w-5 h-5 mr-2 text-green-600" />
                    Industries
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {recruiter.specialties.industries.map((industry, index) => (
                      <button
                        key={index}
                        onClick={() => handleSpecialtyClick(industry, 'industry')}
                        className="inline-flex items-center px-3 py-2 rounded-full text-sm font-medium bg-green-50 text-green-700 hover:bg-green-100 hover:text-green-800 transition-colors border border-green-200"
                      >
                        {industry}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Job Categories */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center text-lg">
                    <Briefcase className="w-5 h-5 mr-2 text-purple-600" />
                    Job Categories
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {recruiter.specialties.jobCategories.map((category, index) => (
                      <button
                        key={index}
                        onClick={() => handleSpecialtyClick(category, 'category')}
                        className="inline-flex items-center px-3 py-2 rounded-full text-sm font-medium bg-purple-50 text-purple-700 hover:bg-purple-100 hover:text-purple-800 transition-colors border border-purple-200"
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Affiliations Section - Only show if affiliations exist */}
        {recruiter.affiliations && (
          <div className="mb-16">
            <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Professional Affiliations</h2>
              <div className="flex flex-wrap gap-4">
                {recruiter.affiliations.map((affiliation, index) => (
                  <div key={index} className="flex items-center bg-gray-50 rounded-lg px-4 py-3 border border-gray-200">
                    <AffiliationIcon type={affiliation.logo} className="w-6 h-6 mr-3 text-gray-600" />
                    <span className="text-sm font-medium text-gray-900">{affiliation.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Open Positions Section - Only show if jobs exist */}
        {MOCK_RECRUITER_JOBS && MOCK_RECRUITER_JOBS.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Open Positions</h2>
              <button 
                onClick={onBrowseJobs}
                className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 text-sm"
              >
                View All Positions
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {MOCK_RECRUITER_JOBS.map((job) => (
                <div key={job.id} className="bg-white rounded-xl border border-gray-100 p-6 hover:border-gray-200 hover:shadow-sm transition-all duration-200">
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
                  <p className="text-gray-600 text-sm mb-4 flex items-center">
                    <Building className="w-4 h-4 mr-1" />
                    {job.company}
                  </p>
                  
                  <div className="space-y-2 mb-6 text-sm">
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                      <span>{job.location}</span>
                    </div>
                    <div className="text-gray-900 font-semibold">{job.salary}</div>
                    <div className="text-gray-500">Posted {job.posted}</div>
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
        )}

        {/* Testimonials Section - Only show if testimonial exists */}
        {recruiter.testimonial && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">What People Say</h2>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 p-8">
              <div className="max-w-4xl mx-auto text-center">
                <blockquote className="text-xl text-gray-700 italic mb-6 leading-relaxed">
                  "{recruiter.testimonial.text}"
                </blockquote>
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">{recruiter.testimonial.author}</div>
                    <div className="text-gray-600 text-sm">{recruiter.testimonial.position}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Blog Posts Section - Only show if posts exist */}
        {MOCK_BLOG_POSTS && MOCK_BLOG_POSTS.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Latest Insights</h2>
              <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 text-sm">
                View All Posts
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MOCK_BLOG_POSTS.map((post) => (
                <div key={post.id} className="bg-white rounded-xl border border-gray-100 p-6 hover:border-gray-200 hover:shadow-sm transition-all duration-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>

                  <button className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1">
                    Read More
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Callouts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Find Jobs Faster */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 p-8">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Find Jobs Faster</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Login or sign up to create customized job alerts, save your searches, upload your resume and more!
                </p>
                <div className="flex items-center space-x-3">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
                    Sign Up
                  </button>
                  <button className="text-blue-600 hover:text-blue-700 font-medium">
                    Or Login
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Skip the Search */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 p-8">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Upload className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Skip the Search</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Send us your resume, and we'll find the jobs that are the best match for you.
                </p>
                <button 
                  onClick={onShowSubmitResume}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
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