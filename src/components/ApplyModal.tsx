import { useState } from 'react';
import { X, User, Edit3, FileText, Check, Loader2 } from 'lucide-react';

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
}

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: Job | null;
}

export function ApplyModal({ isOpen, onClose, job }: ApplyModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleApplyWithSavedData = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Auto-close after success
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 2000);
  };

  const handleEditApplication = () => {
    // This would typically navigate to an application form page
    console.log('Navigating to edit application form for job:', job?.id);
    onClose();
  };

  if (!isOpen || !job) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-auto relative animate-in fade-in-0 zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-full"
          aria-label="Close apply modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Apply for Position</h2>
            <div className="text-gray-600">
              <p className="font-semibold">{job.title}</p>
              <p className="text-sm">{job.company} • {job.location}</p>
            </div>
          </div>

          {/* Success State */}
          {isSubmitted && (
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Application Submitted!</h3>
              <p className="text-gray-600">
                Your application has been successfully submitted. We'll be in touch soon!
              </p>
            </div>
          )}

          {/* Application Options */}
          {!isSubmitted && (
            <div className="space-y-4">
              {/* Apply with Saved Data */}
              <button
                onClick={handleApplyWithSavedData}
                disabled={isSubmitting}
                className="w-full flex items-center justify-center space-x-3 p-6 border-2 border-blue-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                <div className="w-12 h-12 bg-blue-100 group-hover:bg-blue-200 rounded-lg flex items-center justify-center transition-colors">
                  {isSubmitting ? (
                    <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
                  ) : (
                    <User className="w-6 h-6 text-blue-600" />
                  )}
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {isSubmitting ? 'Submitting Application...' : 'Apply with Saved Data'}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Use your previously saved profile and resume information
                  </p>
                </div>
              </button>

              {/* Edit Application */}
              <button
                onClick={handleEditApplication}
                disabled={isSubmitting}
                className="w-full flex items-center justify-center space-x-3 p-6 border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                <div className="w-12 h-12 bg-gray-100 group-hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors">
                  <Edit3 className="w-6 h-6 text-gray-600" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-semibold text-gray-900 mb-1">Edit Application/Resume</h3>
                  <p className="text-sm text-gray-600">
                    Review and modify your application before submitting
                  </p>
                </div>
              </button>

              {/* Saved Data Preview */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Your Saved Information:</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Name:</span>
                    <span className="font-medium">John Doe</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Email:</span>
                    <span className="font-medium">john.doe@email.com</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Resume:</span>
                    <span className="font-medium">John_Doe_Resume_2024.pdf</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Last Updated:</span>
                    <span className="font-medium">Dec 15, 2024</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}