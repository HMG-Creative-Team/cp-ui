import { useState } from 'react';
import { Download, Eye, Filter, Calendar, Building, MapPin } from 'lucide-react';
import { Pagination } from './Pagination';

interface Application {
  id: number;
  jobTitle: string;
  company: string;
  location: string;
  appliedDate: string;
  status: 'Applied' | 'Under Review' | 'Interview Scheduled' | 'Rejected' | 'Offer Extended';
  resumeUsed: string;
}

const MOCK_APPLICATIONS: Application[] = [
  {
    id: 1,
    jobTitle: 'Senior Frontend Developer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    appliedDate: 'Dec 28, 2024',
    status: 'Under Review',
    resumeUsed: 'John_Doe_Resume_2024.pdf'
  },
  {
    id: 2,
    jobTitle: 'Full Stack Engineer',
    company: 'StartupXYZ',
    location: 'Austin, TX',
    appliedDate: 'Dec 25, 2024',
    status: 'Interview Scheduled',
    resumeUsed: 'John_Doe_Resume_2024.pdf'
  },
  {
    id: 3,
    jobTitle: 'UI/UX Designer',
    company: 'DesignStudio',
    location: 'New York, NY',
    appliedDate: 'Dec 22, 2024',
    status: 'Applied',
    resumeUsed: 'John_Doe_Resume_2024.pdf'
  },
  {
    id: 4,
    jobTitle: 'Data Scientist',
    company: 'DataCorp',
    location: 'Seattle, WA',
    appliedDate: 'Dec 20, 2024',
    status: 'Rejected',
    resumeUsed: 'John_Doe_Resume_2024.pdf'
  },
  {
    id: 5,
    jobTitle: 'Backend Engineer',
    company: 'APIFirst',
    location: 'Los Angeles, CA',
    appliedDate: 'Dec 18, 2024',
    status: 'Offer Extended',
    resumeUsed: 'John_Doe_Resume_2024.pdf'
  },
  {
    id: 6,
    jobTitle: 'Product Manager',
    company: 'InnovateCorp',
    location: 'Remote',
    appliedDate: 'Dec 15, 2024',
    status: 'Under Review',
    resumeUsed: 'John_Doe_Resume_2024.pdf'
  }
];

export function ApplicationHistoryPage() {
  const [applications] = useState<Application[]>(MOCK_APPLICATIONS);
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const itemsPerPage = 5;
  
  const filteredApplications = applications.filter(app => {
    return !statusFilter || app.status === statusFilter;
  });

  const totalPages = Math.ceil(filteredApplications.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedApplications = filteredApplications.slice(startIndex, startIndex + itemsPerPage);

  const getStatusColor = (status: Application['status']) => {
    switch (status) {
      case 'Applied':
        return 'bg-blue-100 text-blue-800';
      case 'Under Review':
        return 'bg-yellow-100 text-yellow-800';
      case 'Interview Scheduled':
        return 'bg-purple-100 text-purple-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      case 'Offer Extended':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleDownloadResume = (resumeName: string) => {
    console.log('Downloading resume:', resumeName);
  };

  const handleViewJob = (jobId: number) => {
    console.log('Viewing job:', jobId);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Application History</h2>
            <p className="text-gray-600">Track your job applications and their status.</p>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-all duration-200"
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900"
              >
                <option value="">All Statuses</option>
                <option value="Applied">Applied</option>
                <option value="Under Review">Under Review</option>
                <option value="Interview Scheduled">Interview Scheduled</option>
                <option value="Rejected">Rejected</option>
                <option value="Offer Extended">Offer Extended</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Applications Table - Desktop */}
      <div className="hidden lg:block overflow-hidden border border-gray-200 rounded-lg">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Job Title</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Company</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Location</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Applied Date</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Status</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {paginatedApplications.map((application, index) => (
              <tr key={application.id} className={`hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                <td className="px-6 py-4">
                  <div className="font-semibold text-gray-900 text-sm">{application.jobTitle}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center text-gray-600 text-sm">
                    <Building className="w-4 h-4 mr-2" />
                    {application.company}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center text-gray-600 text-sm">
                    <MapPin className="w-4 h-4 mr-2" />
                    {application.location}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center text-gray-600 text-sm">
                    <Calendar className="w-4 h-4 mr-2" />
                    {application.appliedDate}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                    {application.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleViewJob(application.id)}
                      className="text-blue-600 hover:text-blue-700 p-2 hover:bg-blue-50 rounded-md transition-colors"
                      title="View job details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDownloadResume(application.resumeUsed)}
                      className="text-gray-600 hover:text-gray-700 p-2 hover:bg-gray-50 rounded-md transition-colors"
                      title="Download resume used"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Applications List - Mobile */}
      <div className="lg:hidden space-y-4">
        {paginatedApplications.map((application) => (
          <div key={application.id} className="border border-gray-200 rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {application.jobTitle}
                </h3>
                <p className="text-gray-600 text-sm flex items-center mb-2">
                  <Building className="w-4 h-4 mr-1" />
                  {application.company}
                </p>
              </div>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                {application.status}
              </span>
            </div>
            
            <div className="space-y-2 mb-4 text-sm">
              <div className="flex items-center text-gray-600">
                <MapPin className="w-4 h-4 mr-2" />
                <span>{application.location}</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Calendar className="w-4 h-4 mr-2" />
                <span>Applied: {application.appliedDate}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => handleViewJob(application.id)}
                className="flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
              >
                <Eye className="w-4 h-4 mr-2" />
                View Job
              </button>
              <button
                onClick={() => handleDownloadResume(application.resumeUsed)}
                className="flex items-center px-4 py-2 text-sm font-medium text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Download className="w-4 h-4 mr-2" />
                Resume
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}

      {/* Summary Stats */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{applications.length}</div>
            <div className="text-sm text-gray-600">Total Applications</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {applications.filter(app => app.status === 'Under Review').length}
            </div>
            <div className="text-sm text-gray-600">Under Review</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {applications.filter(app => app.status === 'Interview Scheduled').length}
            </div>
            <div className="text-sm text-gray-600">Interviews</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {applications.filter(app => app.status === 'Offer Extended').length}
            </div>
            <div className="text-sm text-gray-600">Offers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">
              {applications.filter(app => app.status === 'Rejected').length}
            </div>
            <div className="text-sm text-gray-600">Rejected</div>
          </div>
        </div>
      </div>
    </div>
  );
}