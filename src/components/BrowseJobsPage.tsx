import { useState, useEffect } from 'react';
import { Filter, Grid, LayoutPanelLeft, Table, Briefcase } from 'lucide-react';
import { SearchBar } from './SearchBar';
import { JobListingCard } from './JobListingCard';
import { JobCard } from './JobCard';
import { JobDetailsPanel } from './JobDetailsPanel';
import { FiltersPanel } from './FiltersPanel';
import { JobSearchPaginationFooter } from './JobSearchPaginationFooter';
import { JobsTableView } from './JobsTableView';
import {
  type JobSearchViewMode,
  readJobSearchViewMode,
  writeJobSearchViewMode,
  jobsContentColumnClass,
  jobDetailsPanelColumnClass,
} from '../utils/jobSearchViewMode';

const MOCK_JOBS = [
  {
    id: 1,
    title: 'Senior Frontend Developer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$140k - $180k',
    experience: '5+ years',
    featured: true,
    remote: true,
    posted: '2 days ago',
    description: 'We\'re looking for a skilled frontend developer to join our growing team...',
    skills: ['React', 'TypeScript', 'GraphQL', 'Tailwind CSS', 'Node.js'],
    saved: false,
    instantInterview: true
  },
  {
    id: 2,
    title: 'Full Stack Engineer',
    company: 'StartupXYZ',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$120k - $160k',
    experience: '3+ years',
    featured: false,
    remote: false,
    posted: '5 days ago',
    description: 'Join our fast-paced startup environment where you\'ll work on cutting-edge technology...',
    skills: ['Python', 'Django', 'React', 'PostgreSQL', 'AWS'],
    saved: true
  },
  {
    id: 3,
    title: 'DevOps Engineer',
    company: 'CloudScale Inc',
    location: 'Remote',
    type: 'Contract',
    salary: '$95/hour',
    experience: '4+ years',
    featured: false,
    remote: true,
    posted: '1 week ago',
    description: 'Help us scale our infrastructure and improve deployment processes...',
    skills: ['Kubernetes', 'Docker', 'AWS', 'Terraform', 'CI/CD'],
    saved: false
  },
  {
    id: 4,
    title: 'UI/UX Designer',
    company: 'DesignStudio',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$90k - $130k',
    experience: '2+ years',
    featured: true,
    remote: false,
    posted: '3 days ago',
    description: 'Create beautiful and intuitive user experiences for our digital products...',
    skills: ['Figma', 'Sketch', 'Prototyping', 'User Research', 'Design Systems'],
    saved: false,
    instantInterview: true
  },
  {
    id: 5,
    title: 'Data Scientist',
    company: 'DataCorp',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$130k - $170k',
    experience: '3+ years',
    featured: false,
    remote: true,
    posted: '4 days ago',
    description: 'Analyze complex datasets and build machine learning models...',
    skills: ['Python', 'Machine Learning', 'SQL', 'TensorFlow', 'Statistics'],
    saved: true
  },
  {
    id: 6,
    title: 'Backend Engineer',
    company: 'APIFirst',
    location: 'Los Angeles, CA',
    type: 'Full-time',
    salary: '$125k - $155k',
    experience: '4+ years',
    featured: false,
    remote: true,
    posted: '1 week ago',
    description: 'Build scalable backend services and APIs for millions of users...',
    skills: ['Java', 'Spring Boot', 'Microservices', 'MongoDB', 'Redis'],
    saved: false
  },
  {
    id: 7,
    title: 'Product Manager',
    company: 'InnovateCorp',
    location: 'Remote',
    type: 'Full-time',
    salary: '$110k - $150k',
    experience: '5+ years',
    featured: false,
    remote: true,
    posted: '6 days ago',
    description: 'Lead product strategy and work with cross-functional teams...',
    skills: ['Product Strategy', 'Analytics', 'Agile', 'User Research', 'Roadmapping'],
    saved: false
  },
  {
    id: 8,
    title: 'Mobile Developer',
    company: 'AppTech',
    location: 'Miami, FL',
    type: 'Full-time',
    salary: '$115k - $145k',
    experience: '3+ years',
    featured: true,
    remote: false,
    posted: '2 days ago',
    description: 'Develop native mobile applications for iOS and Android platforms...',
    skills: ['React Native', 'Swift', 'Kotlin', 'Firebase', 'Redux'],
    saved: false
  }
];

const BROWSE_VIEW_STORAGE_KEY = 'browseJobsViewLayout';
const BROWSE_VIEW_LEGACY_KEY = 'browseJobsViewMode';

interface BrowseJobsPageProps {
  onNewSearch: () => void;
  onShowSubmitResume: () => void;
  onLocationClick?: (location: string) => void;
  onShowRecruiterProfile?: (recruiterId: string) => void;
  onJobTitleClick?: (jobId: number) => void;
  onCategoryClick?: (category: string) => void;
}

export function BrowseJobsPage({ onShowSubmitResume, onLocationClick, onShowRecruiterProfile, onJobTitleClick, onCategoryClick }: BrowseJobsPageProps) {
  const [jobs] = useState(MOCK_JOBS);
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [savedJobs, setSavedJobs] = useState<Set<number>>(new Set([2, 5]));
  const [selectedJob, setSelectedJob] = useState<typeof MOCK_JOBS[0] | null>(MOCK_JOBS[0]);
  const [isLoggedIn] = useState(false);
  const [showMobileJobDetails, setShowMobileJobDetails] = useState(false);
  const [mobileSelectedJob, setMobileSelectedJob] = useState<typeof MOCK_JOBS[0] | null>(null);
  const [viewMode, setViewMode] = useState<JobSearchViewMode>(() =>
    readJobSearchViewMode(BROWSE_VIEW_STORAGE_KEY, BROWSE_VIEW_LEGACY_KEY)
  );

  const handleViewModeChange = (mode: JobSearchViewMode) => {
    setViewMode(mode);
    writeJobSearchViewMode(BROWSE_VIEW_STORAGE_KEY, mode);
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

  const handleSearch = () => {
    setCurrentPage(1);
    // Auto-select first job when showing results
    if (filteredJobs.length > 0) {
      setSelectedJob(filteredJobs[0]);
    }
  };

  const handleMobileApply = (job: typeof MOCK_JOBS[0]) => {
    setMobileSelectedJob(job);
    setShowMobileJobDetails(true);
  };

  const handleBackToResults = () => {
    setShowMobileJobDetails(false);
    setMobileSelectedJob(null);
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = !searchTerm || 
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesLocation = !location || 
      job.location.toLowerCase().includes(location.toLowerCase());
    
    return matchesSearch && matchesLocation;
  });

  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedJobs = filteredJobs.slice(startIndex, startIndex + itemsPerPage);

  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  // Update selected job when pagination changes
  useEffect(() => {
    if (paginatedJobs.length > 0 && !paginatedJobs.find(job => job.id === selectedJob?.id)) {
      setSelectedJob(paginatedJobs[0]);
    }
  }, [currentPage, paginatedJobs, selectedJob]);

  // Mobile Job Details View
  if (showMobileJobDetails && mobileSelectedJob) {
    return (
      <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back Button */}
          <div className="mb-6 lg:hidden">
            <button
              onClick={handleBackToResults}
              className="flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Results
            </button>
          </div>

          {/* Mobile Job Details */}
          <div className="lg:hidden">
            <JobDetailsPanel
              job={mobileSelectedJob}
              isSaved={savedJobs.has(mobileSelectedJob.id)}
              onToggleSave={() => toggleSaveJob(mobileSelectedJob.id)}
              isLoggedIn={isLoggedIn}
              onShowSubmitResume={onShowSubmitResume}
              onLocationClick={onLocationClick}
              onShowRecruiterProfile={onShowRecruiterProfile}
            />
          </div>

          {/* Desktop fallback - should not be visible */}
          <div className="hidden lg:block">
            <div className="text-center py-12">
              <p className="text-gray-600">Please use the main browse interface on desktop.</p>
              <button
                onClick={handleBackToResults}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Back to Browse
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Browse Jobs</h1>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            location={location}
            setLocation={setLocation}
            onSearch={handleSearch}
          />
        </div>

        <div className="space-y-6">
          {/* Results Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              Available Jobs ({filteredJobs.length})
            </h2>
            
            <div className="flex items-center gap-4">
              {/* View Toggle */}
              <div className="flex flex-wrap items-center bg-white border border-gray-200 rounded-lg p-1 shadow-sm gap-0.5">
                <button
                  type="button"
                  onClick={() => handleViewModeChange('split')}
                  className={`flex items-center px-2.5 sm:px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    viewMode === 'split'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <LayoutPanelLeft className="w-4 h-4 mr-1.5 shrink-0" aria-hidden />
                  Split
                </button>
                <button
                  type="button"
                  onClick={() => handleViewModeChange('grid')}
                  className={`flex items-center px-2.5 sm:px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    viewMode === 'grid'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Grid className="w-4 h-4 mr-1.5 shrink-0" aria-hidden />
                  Grid
                </button>
                <button
                  type="button"
                  onClick={() => handleViewModeChange('list')}
                  className={`flex items-center px-2.5 sm:px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    viewMode === 'list'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Table className="w-4 h-4 mr-1.5 shrink-0" aria-hidden />
                  List
                </button>
              </div>
              
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 sm:w-auto w-full justify-center"
              >
                <Filter className="w-4 h-4" />
                Filters
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Filters Sidebar */}
            {showFilters && (
              <div className="lg:col-span-3 order-1 lg:order-none">
                <FiltersPanel />
              </div>
            )}

            {/* Jobs Content */}
            <div className={jobsContentColumnClass(viewMode, showFilters)}>
              {paginatedJobs.length > 0 ? (
                <>
                  {viewMode === 'split' ? (
                    <div className="space-y-4">
                      {paginatedJobs.map(job => (
                        <JobListingCard
                          key={job.id}
                          job={job}
                          isSaved={savedJobs.has(job.id)}
                          onToggleSave={() => toggleSaveJob(job.id)}
                          onSelect={() => setSelectedJob(job)}
                          isSelected={selectedJob?.id === job.id}
                          onMobileApply={() => handleMobileApply(job)}
                          onLocationClick={onLocationClick}
                          onCategoryClick={onCategoryClick}
                          onJobTitleClick={onJobTitleClick}
                        />
                      ))}
                    </div>
                  ) : viewMode === 'grid' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {paginatedJobs.map(job => (
                        <JobCard
                          key={job.id}
                          job={job}
                          isSaved={savedJobs.has(job.id)}
                          onToggleSave={() => toggleSaveJob(job.id)}
                          viewMode="grid"
                          onJobTitleClick={(jobId) => {
                            const selectedJob = jobs.find(j => j.id === jobId);
                            if (selectedJob) {
                              onJobTitleClick?.(jobId);
                            }
                          }}
                        />
                      ))}
                    </div>
                  ) : (
                    <JobsTableView
                      jobs={paginatedJobs}
                      savedJobIds={savedJobs}
                      onToggleSave={toggleSaveJob}
                      onJobTitleClick={onJobTitleClick}
                      onLocationClick={onLocationClick}
                      onCategoryClick={onCategoryClick}
                    />
                  )}
                  
                  <JobSearchPaginationFooter
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalItems={filteredJobs.length}
                    itemsPerPage={itemsPerPage}
                    onPageChange={setCurrentPage}
                    onItemsPerPageChange={(size) => {
                      setItemsPerPage(size);
                      setCurrentPage(1);
                    }}
                  />
                </>
              ) : (
                <div className="text-center py-12">
                  <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No jobs found</h3>
                  <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
                </div>
              )}
            </div>

            {/* Job Details Panel */}
            {viewMode === 'split' && (
              <div className={jobDetailsPanelColumnClass(showFilters)}>
                <JobDetailsPanel
                  job={selectedJob}
                  isSaved={selectedJob ? savedJobs.has(selectedJob.id) : false}
                  onToggleSave={() => selectedJob && toggleSaveJob(selectedJob.id)}
                  isLoggedIn={isLoggedIn}
                  onShowSubmitResume={onShowSubmitResume}
                  onLocationClick={onLocationClick}
                  onShowRecruiterProfile={onShowRecruiterProfile}
                  onJobTitleClick={onJobTitleClick}
                />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}