import { useState, useEffect } from 'react';
import { Filter, Grid2x2 as Grid, LayoutPanelLeft, Table, Briefcase } from 'lucide-react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { JobListingCard } from './components/JobListingCard';
import { JobDetailsPanel } from './components/JobDetailsPanel';
import { JobCard } from './components/JobCard';
import { FiltersPanel } from './components/FiltersPanel';
import { QuickActions } from './components/QuickActions';
import { JobSearchPaginationFooter } from './components/JobSearchPaginationFooter';
import { SavedSearchesPage } from './components/SavedSearchesPage';
import { SavedJobsPage } from './components/SavedJobsPage';
import { BrowseJobsPage } from './components/BrowseJobsPage';
import { SubmitResumePage } from './components/SubmitResumePage';
import { ProfileLayout } from './components/ProfileLayout';
import { PersonalInformationPage } from './components/PersonalInformationPage';
import { ResumePage } from './components/ResumePage';
import { ApplicationHistoryPage } from './components/ApplicationHistoryPage';
import { PreferencesPage } from './components/PreferencesPage';
import { LocationPage } from './components/LocationPage';
import { RecruiterPage } from './components/RecruiterPage';
import { CategoryPage } from './components/CategoryPage';
import { MapSearchPage } from './components/MapSearchPage';
import { JobDetailPage } from './components/JobDetailPage';
import { JobsTableView } from './components/JobsTableView';
import {
  type JobSearchViewMode,
  readJobSearchViewMode,
  writeJobSearchViewMode,
  jobsContentColumnClass,
  jobDetailsPanelColumnClass,
} from './utils/jobSearchViewMode';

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
    description: 'We\'re looking for a skilled frontend developer to join our growing team and help build the next generation of web applications. You\'ll work with cutting-edge technologies and collaborate with a talented team of designers and engineers to create exceptional user experiences.',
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
    description: 'Join our fast-paced startup environment where you\'ll work on cutting-edge technology and have the opportunity to shape the future of our platform. We\'re building innovative solutions that impact millions of users worldwide.',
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
    description: 'Help us scale our infrastructure and improve deployment processes for our rapidly growing platform. You\'ll work with modern cloud technologies and help build robust, scalable systems that can handle millions of requests.',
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
    description: 'Create beautiful and intuitive user experiences for our digital products. You\'ll work closely with product managers and engineers to design user-centered solutions that delight our customers and drive business results.',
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
    description: 'Analyze complex datasets and build machine learning models to drive business insights and product improvements. You\'ll work with large-scale data and cutting-edge ML technologies to solve challenging problems.',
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
    description: 'Build scalable backend services and APIs for millions of users. You\'ll design and implement robust microservices architecture and work with modern technologies to create high-performance systems.',
    skills: ['Java', 'Spring Boot', 'Microservices', 'MongoDB', 'Redis'],
    saved: false
  }
];

const SEARCH_VIEW_STORAGE_KEY = 'searchResultsViewLayout';
const SEARCH_VIEW_LEGACY_KEY = 'searchResultsViewMode';

function App() {
  const [jobs] = useState(MOCK_JOBS);
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [savedJobs, setSavedJobs] = useState<Set<number>>(new Set([2, 5]));
  const [showMainSearch, setShowMainSearch] = useState(true);
  const [selectedJob, setSelectedJob] = useState<typeof MOCK_JOBS[0] | null>(null);
  const [isLoggedIn] = useState(false); // Change to true to test logged-in state
  const [showMobileJobDetails, setShowMobileJobDetails] = useState(false);
  const [mobileSelectedJob, setMobileSelectedJob] = useState<typeof MOCK_JOBS[0] | null>(null);
  const [viewMode, setViewMode] = useState<JobSearchViewMode>(() =>
    readJobSearchViewMode(SEARCH_VIEW_STORAGE_KEY, SEARCH_VIEW_LEGACY_KEY)
  );
  const [showSavedSearches, setShowSavedSearches] = useState(false);
  const [showSavedJobs, setShowSavedJobs] = useState(false);
  const [showBrowseJobs, setShowBrowseJobs] = useState(false);
  const [showSubmitResume, setShowSubmitResume] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [profileSection, setProfileSection] = useState('personal-information');
  const [showLocationPage, setShowLocationPage] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState({ location: 'Seattle', state: 'WA' });
  const [showRecruiterPage, setShowRecruiterPage] = useState(false);
  const [selectedRecruiterId, setSelectedRecruiterId] = useState('');
  const [showCategoryPage, setShowCategoryPage] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Technology');
  const [showMapSearch, setShowMapSearch] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<number | null>(null);
  const [showJobDetail, setShowJobDetail] = useState(false);

  const handleViewModeChange = (mode: JobSearchViewMode) => {
    setViewMode(mode);
    writeJobSearchViewMode(SEARCH_VIEW_STORAGE_KEY, mode);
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

  const handleNewSearch = () => {
    setSearchTerm('');
    setLocation('');
    setCurrentPage(1);
    setShowMainSearch(true);
    setShowMobileJobDetails(false);
    setMobileSelectedJob(null);
    setShowSavedJobs(false);
    setShowSavedSearches(false);
    setShowBrowseJobs(false);
    setShowSubmitResume(false);
    setShowProfile(false);
    setShowLocationPage(false);
    setSelectedJob(null);
    setShowFilters(false);
    setShowMapSearch(false);
  };

  const handleBrowseJobs = () => {
    setShowBrowseJobs(true);
    setShowMainSearch(false);
    setShowMobileJobDetails(false);
    setMobileSelectedJob(null);
    setShowSavedJobs(false);
    setShowSavedSearches(false);
    setShowSubmitResume(false);
    setShowProfile(false);
    setShowLocationPage(false);
    setShowMapSearch(false);
  };

  const handleShowSavedJobs = () => {
    setShowSavedJobs(true);
    setShowMainSearch(false);
    setShowMobileJobDetails(false);
    setMobileSelectedJob(null);
    setShowSavedSearches(false);
    setShowBrowseJobs(false);
    setShowSubmitResume(false);
    setShowProfile(false);
    setShowLocationPage(false);
    setShowMapSearch(false);
  };

  const handleShowSavedSearches = () => {
    setShowSavedSearches(true);
    setShowMainSearch(false);
    setShowMobileJobDetails(false);
    setMobileSelectedJob(null);
    setShowSavedJobs(false);
    setShowBrowseJobs(false);
    setShowSubmitResume(false);
    setShowProfile(false);
    setShowLocationPage(false);
    setShowMapSearch(false);
  };

  const handleShowSubmitResume = () => {
    setShowSubmitResume(true);
    setShowMainSearch(false);
    setShowMobileJobDetails(false);
    setMobileSelectedJob(null);
    setShowSavedJobs(false);
    setShowSavedSearches(false);
    setShowBrowseJobs(false);
    setShowProfile(false);
    setShowLocationPage(false);
    setShowMapSearch(false);
  };

  const handleShowProfile = (section: string = 'personal-information') => {
    setShowProfile(true);
    setProfileSection(section);
    setShowMainSearch(false);
    setShowMobileJobDetails(false);
    setMobileSelectedJob(null);
    setShowSavedJobs(false);
    setShowSavedSearches(false);
    setShowBrowseJobs(false);
    setShowSubmitResume(false);
    setShowLocationPage(false);
    setShowMapSearch(false);
  };

  const handleShowLocationPage = (location: string = 'Seattle', state: string = 'WA') => {
    setSelectedLocation({ location, state });
    setShowLocationPage(true);
    setShowMainSearch(false);
    setShowMobileJobDetails(false);
    setMobileSelectedJob(null);
    setShowSavedJobs(false);
    setShowSavedSearches(false);
    setShowBrowseJobs(false);
    setShowSubmitResume(false);
    setShowProfile(false);
    setShowRecruiterPage(false);
    setShowMapSearch(false);
  };

  const handleShowRecruiterProfile = (recruiterId: string) => {
    setSelectedRecruiterId(recruiterId);
    setShowRecruiterPage(true);
    setShowMainSearch(false);
    setShowMobileJobDetails(false);
    setMobileSelectedJob(null);
    setShowSavedJobs(false);
    setShowSavedSearches(false);
    setShowBrowseJobs(false);
    setShowSubmitResume(false);
    setShowProfile(false);
    setShowLocationPage(false);
    setShowCategoryPage(false);
    setShowMapSearch(false);
  };

  const handleShowCategoryPage = (category: string) => {
    setSelectedCategory(category);
    setShowCategoryPage(true);
    setShowMainSearch(false);
    setShowMobileJobDetails(false);
    setMobileSelectedJob(null);
    setShowSavedJobs(false);
    setShowSavedSearches(false);
    setShowBrowseJobs(false);
    setShowSubmitResume(false);
    setShowProfile(false);
    setShowLocationPage(false);
    setShowRecruiterPage(false);
    setShowMapSearch(false);
  };

  const handleShowMapSearch = () => {
    setShowMapSearch(true);
    setShowMainSearch(false);
    setShowMobileJobDetails(false);
    setMobileSelectedJob(null);
    setShowSavedJobs(false);
    setShowSavedSearches(false);
    setShowBrowseJobs(false);
    setShowSubmitResume(false);
    setShowProfile(false);
    setShowLocationPage(false);
    setShowRecruiterPage(false);
    setShowCategoryPage(false);
  };

  const handleLocationClick = (locationString: string) => {
    // Parse location string (e.g., "Seattle, WA" or "Austin, TX")
    const locationParts = locationString.split(', ');
    if (locationParts.length >= 2) {
      const city = locationParts[0].trim();
      const state = locationParts[1].trim();
      handleShowLocationPage(city, state);
    } else {
      // Fallback for single location names
      handleShowLocationPage(locationString, '');
    }
  };

  const handleSearch = () => {
    setCurrentPage(1);
    setShowMainSearch(false);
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

  const handleJobTitleClick = (jobId: number) => {
    // Navigate to job detail page
    setSelectedJobId(jobId);
    setShowJobDetail(true);
    setShowMainSearch(false);
    setShowBrowseJobs(false);
    setShowMobileJobDetails(false);
    setMobileSelectedJob(null);
    setShowSavedJobs(false);
    setShowSavedSearches(false);
    setShowSubmitResume(false);
    setShowProfile(false);
    setShowLocationPage(false);
    setShowRecruiterPage(false);
    setShowCategoryPage(false);
    setShowMapSearch(false);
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
    if (!showMainSearch && paginatedJobs.length > 0 && !paginatedJobs.find(job => job.id === selectedJob?.id)) {
      setSelectedJob(paginatedJobs[0]);
    }
  }, [currentPage, paginatedJobs, selectedJob, showMainSearch]);

  // Category Page View
  if (showCategoryPage) {
    return (
      <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
        <Header onNewSearch={handleNewSearch} onBrowseJobs={handleBrowseJobs} onShowJobAlerts={handleShowSavedSearches} onShowSavedJobs={handleShowSavedJobs} onShowSubmitResume={handleShowSubmitResume} onShowProfile={handleShowProfile} onShowMapSearch={handleShowMapSearch} />
        <CategoryPage 
          category={selectedCategory}
          onBrowseJobs={handleBrowseJobs}
          onShowSubmitResume={handleShowSubmitResume}
        />
      </div>
    );
  }

  // Job Detail Page View
  if (showJobDetail && selectedJobId) {
    return (
      <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
        <Header onNewSearch={handleNewSearch} onBrowseJobs={handleBrowseJobs} onShowJobAlerts={handleShowSavedSearches} onShowSavedJobs={handleShowSavedJobs} onShowSubmitResume={handleShowSubmitResume} onShowProfile={handleShowProfile} onShowMapSearch={handleShowMapSearch} />
        <JobDetailPage 
          jobId={selectedJobId}
          jobs={jobs}
          onBack={() => {
            setShowJobDetail(false);
            setSelectedJobId(null);
          }}
          onToggleSave={toggleSaveJob}
          savedJobs={savedJobs}
          onShowSubmitResume={handleShowSubmitResume}
          onJobTitleClick={handleJobTitleClick}
        />
      </div>
    );
  }

  // Map Search Page View
  if (showMapSearch) {
    return (
      <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
        <Header onNewSearch={handleNewSearch} onBrowseJobs={handleBrowseJobs} onShowJobAlerts={handleShowSavedSearches} onShowSavedJobs={handleShowSavedJobs} onShowSubmitResume={handleShowSubmitResume} onShowProfile={handleShowProfile} onShowMapSearch={handleShowMapSearch} />
        <MapSearchPage onShowSubmitResume={handleShowSubmitResume} />
      </div>
    );
  }

  // Recruiter Page View
  if (showRecruiterPage) {
    return (
      <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
        <Header onNewSearch={handleNewSearch} onBrowseJobs={handleBrowseJobs} onShowJobAlerts={handleShowSavedSearches} onShowSavedJobs={handleShowSavedJobs} onShowSubmitResume={handleShowSubmitResume} onShowProfile={handleShowProfile} onShowMapSearch={handleShowMapSearch} />
        <RecruiterPage recruiterId={selectedRecruiterId} onBrowseJobs={handleBrowseJobs} onShowSubmitResume={handleShowSubmitResume} />
      </div>
    );
  }

  // Saved Jobs Page View
  if (showSavedJobs) {
    return (
      <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
        <Header onNewSearch={handleNewSearch} onBrowseJobs={handleBrowseJobs} onShowJobAlerts={handleShowSavedSearches} onShowSavedJobs={handleShowSavedJobs} onShowSubmitResume={handleShowSubmitResume} onShowProfile={handleShowProfile} onShowMapSearch={handleShowMapSearch} />
        <SavedJobsPage />
      </div>
    );
  }

  // Saved Searches Page View
  if (showSavedSearches) {
    return (
      <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
        <Header onNewSearch={handleNewSearch} onBrowseJobs={handleBrowseJobs} onShowJobAlerts={handleShowSavedSearches} onShowSavedJobs={handleShowSavedJobs} onShowSubmitResume={handleShowSubmitResume} onShowProfile={handleShowProfile} onShowMapSearch={handleShowMapSearch} />
        <SavedSearchesPage />
      </div>
    );
  }

  // Browse Jobs Page View
  if (showBrowseJobs) {
    return (
      <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
        <Header onNewSearch={handleNewSearch} onBrowseJobs={handleBrowseJobs} onShowJobAlerts={handleShowSavedSearches} onShowSavedJobs={handleShowSavedJobs} onShowSubmitResume={handleShowSubmitResume} onShowProfile={handleShowProfile} onShowMapSearch={handleShowMapSearch} />
        <BrowseJobsPage onNewSearch={handleNewSearch} onShowSubmitResume={handleShowSubmitResume} onLocationClick={handleLocationClick} onShowRecruiterProfile={handleShowRecruiterProfile} onJobTitleClick={handleJobTitleClick} onCategoryClick={handleShowCategoryPage} />
      </div>
    );
  }

  // Submit Resume Page View
  if (showSubmitResume) {
    return (
      <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
        <Header onNewSearch={handleNewSearch} onBrowseJobs={handleBrowseJobs} onShowJobAlerts={handleShowSavedSearches} onShowSavedJobs={handleShowSavedJobs} onShowSubmitResume={handleShowSubmitResume} onShowProfile={handleShowProfile} onShowMapSearch={handleShowMapSearch} />
        <SubmitResumePage />
      </div>
    );
  }

  // Profile Page View
  if (showProfile) {
    const renderProfileContent = () => {
      switch (profileSection) {
        case 'personal-information':
          return <PersonalInformationPage />;
        case 'resume':
          return <ResumePage />;
        case 'application-history':
          return <ApplicationHistoryPage />;
        case 'preferences':
          return <PreferencesPage />;
        default:
          return <PersonalInformationPage />;
      }
    };

    return (
      <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
        <Header onNewSearch={handleNewSearch} onBrowseJobs={handleBrowseJobs} onShowJobAlerts={handleShowSavedSearches} onShowSavedJobs={handleShowSavedJobs} onShowSubmitResume={handleShowSubmitResume} onShowProfile={handleShowProfile} onShowMapSearch={handleShowMapSearch} />
        <ProfileLayout activeSection={profileSection} onSectionChange={setProfileSection}>
          {renderProfileContent()}
        </ProfileLayout>
      </div>
    );
  }

  // Location Page View
  if (showLocationPage) {
    return (
      <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
        <Header onNewSearch={handleNewSearch} onBrowseJobs={handleBrowseJobs} onShowJobAlerts={handleShowSavedSearches} onShowSavedJobs={handleShowSavedJobs} onShowSubmitResume={handleShowSubmitResume} onShowProfile={handleShowProfile} onShowMapSearch={handleShowMapSearch} />
        <LocationPage 
          location={selectedLocation.location}
          state={selectedLocation.state}
          onBrowseJobs={handleBrowseJobs}
          onShowSubmitResume={handleShowSubmitResume}
        />
      </div>
    );
  }

  // Mobile Job Details View
  if (showMobileJobDetails && mobileSelectedJob) {
    return (
      <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
        <Header onNewSearch={handleNewSearch} onBrowseJobs={handleBrowseJobs} onShowJobAlerts={handleShowSavedSearches} onShowSavedJobs={handleShowSavedJobs} onShowSubmitResume={handleShowSubmitResume} onShowProfile={handleShowProfile} onShowMapSearch={handleShowMapSearch} />
        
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
              onShowSubmitResume={handleShowSubmitResume}
              onShowRecruiterProfile={handleShowRecruiterProfile}
            />
          </div>

          {/* Desktop fallback - should not be visible */}
          <div className="hidden lg:block">
            <div className="text-center py-12">
              <p className="text-gray-600">Please use the main search interface on desktop.</p>
              <button
                onClick={handleBackToResults}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Back to Search
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
      <Header onNewSearch={handleNewSearch} onBrowseJobs={handleBrowseJobs} onShowJobAlerts={handleShowSavedSearches} onShowSavedJobs={handleShowSavedJobs} onShowSubmitResume={handleShowSubmitResume} onShowProfile={handleShowProfile} onShowMapSearch={handleShowMapSearch} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showMainSearch ? (
          <>
            {/* Main Search Page */}
            <div className="mb-8">
              <SearchBar 
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                location={location}
                setLocation={setLocation}
                onSearch={handleSearch}
                onLocationSuggestionClick={handleLocationClick}
              />
            </div>
            <QuickActions onShowSubmitResume={handleShowSubmitResume} />
          </>
        ) : (
          <>
            {/* Search Results Page */}
            <div className="mb-8">
              <SearchBar 
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                location={location}
                setLocation={setLocation}
                onSearch={handleSearch}
                onLocationSuggestionClick={handleLocationClick}
              />
            </div>

            <div className="space-y-6">
              {/* Results Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <h1 className="text-2xl font-semibold text-gray-900">
                  Available Jobs ({filteredJobs.length})
                </h1>
                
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
                  <div className="lg:col-span-3">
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
                              onLocationClick={handleLocationClick}
                              onCategoryClick={handleShowCategoryPage}
                              onJobTitleClick={handleJobTitleClick}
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
                              onJobTitleClick={handleJobTitleClick}
                            />
                          ))}
                        </div>
                      ) : (
                        <JobsTableView
                          jobs={paginatedJobs}
                          savedJobIds={savedJobs}
                          onToggleSave={toggleSaveJob}
                          onJobTitleClick={handleJobTitleClick}
                          onLocationClick={handleLocationClick}
                          onCategoryClick={handleShowCategoryPage}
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
                      onShowSubmitResume={handleShowSubmitResume}
                      onLocationClick={handleLocationClick}
                      onShowRecruiterProfile={handleShowRecruiterProfile}
                      onJobTitleClick={handleJobTitleClick}
                    />
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;