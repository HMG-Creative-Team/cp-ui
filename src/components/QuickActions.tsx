import { Bell, Upload } from 'lucide-react';

interface QuickActionsProps {
  onShowSubmitResume?: () => void;
}

export function QuickActions({ onShowSubmitResume }: QuickActionsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      {/* Find Jobs Faster Card */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6 hover:border-blue-300 transition-all duration-200 shadow-sm">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Bell className="w-6 h-6 text-blue-600" />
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

      {/* Skip the Search Card */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6 hover:border-blue-300 transition-all duration-200 shadow-sm">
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
  );
}