import React, { useState } from 'react';
import { Upload, FileText, Check, Camera, Mic, Video, Link, Box, Droplet as Dropbox, Facebook, Instagram, Folder, Cloud } from 'lucide-react';

export function SubmitResumePage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [sendUpdates, setSendUpdates] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [coverLetterFile, setCoverLetterFile] = useState<File | null>(null);
  const [showCoverLetter, setShowCoverLetter] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isFormValid = firstName.trim() && lastName.trim() && email.trim() && resumeFile;

  const handleResumeUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setResumeFile(file);
    }
  };

  const handleCoverLetterUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setCoverLetterFile(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Resume Submitted Successfully!</h2>
            <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
              Thanks for submitting your resume! We'll review your information and match you with the best available jobs.
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-25" style={{ backgroundColor: '#fafafa' }}>
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Submit Your Resume</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal Information */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Personal Information</h2>
            
            <div className="space-y-6">
              {/* Name Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900"
                    placeholder="Enter your first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900"
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900"
                  placeholder="Enter your email address"
                />
              </div>

              {/* Email Updates Checkbox */}
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="sendUpdates"
                  checked={sendUpdates}
                  onChange={(e) => setSendUpdates(e.target.checked)}
                  className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-2"
                />
                <label htmlFor="sendUpdates" className="text-sm text-gray-700 leading-relaxed">
                  <span className="font-medium">Send Me Featured Job Updates</span>
                  <br />
                  <span className="text-gray-600">
                    By checking this box and submitting this form, I am giving my permission to Haley Marketing Group to send me email with new job opportunities and career news.
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Resume Upload Section */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Upload Your Resume</h2>
            
            <div className="space-y-6">
              {/* File Upload Area */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <Upload className="w-12 h-12 text-gray-400" />
                  </div>
                  
                  <div>
                    <p className="text-gray-700 font-medium mb-2">Upload your resume here, browse files or import from:</p>
                    
                    {/* Import Options */}
                    <div className="flex flex-wrap justify-center gap-3 mb-6">
                      <button type="button" className="p-2 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors">
                        <Folder className="w-5 h-5 text-gray-600" />
                      </button>
                      <button type="button" className="p-2 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors">
                        <Box className="w-5 h-5 text-gray-600" />
                      </button>
                      <button type="button" className="p-2 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors">
                        <Dropbox className="w-5 h-5 text-gray-600" />
                      </button>
                      <button type="button" className="p-2 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors">
                        <Facebook className="w-5 h-5 text-gray-600" />
                      </button>
                      <button type="button" className="p-2 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors">
                        <Cloud className="w-5 h-5 text-gray-600" />
                      </button>
                      <button type="button" className="p-2 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors">
                        <Instagram className="w-5 h-5 text-gray-600" />
                      </button>
                      <button type="button" className="p-2 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors">
                        <Link className="w-5 h-5 text-gray-600" />
                      </button>
                      <button type="button" className="p-2 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors">
                        <Camera className="w-5 h-5 text-gray-600" />
                      </button>
                      <button type="button" className="p-2 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors">
                        <Mic className="w-5 h-5 text-gray-600" />
                      </button>
                      <button type="button" className="p-2 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors">
                        <Video className="w-5 h-5 text-gray-600" />
                      </button>
                    </div>
                    
                    <input
                      type="file"
                      id="resume-upload"
                      accept=".pdf,.doc,.docx,.txt"
                      onChange={handleResumeUpload}
                      className="hidden"
                    />
                    <label
                      htmlFor="resume-upload"
                      className="inline-flex items-center px-6 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer transition-colors"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Choose File
                    </label>
                  </div>
                  
                  {resumeFile && (
                    <div className="flex items-center justify-center space-x-2 text-sm text-green-600">
                      <FileText className="w-4 h-4" />
                      <span>{resumeFile.name}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Add Cover Letter Button */}
              {!showCoverLetter && (
                <button
                  type="button"
                  onClick={() => setShowCoverLetter(true)}
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm underline"
                >
                  Add a Cover Letter
                </button>
              )}

              {/* Cover Letter Upload */}
              {showCoverLetter && (
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 mb-3">Cover Letter (Optional)</h3>
                  <div className="flex items-center space-x-4">
                    <input
                      type="file"
                      id="cover-letter-upload"
                      accept=".pdf,.doc,.docx,.txt"
                      onChange={handleCoverLetterUpload}
                      className="hidden"
                    />
                    <label
                      htmlFor="cover-letter-upload"
                      className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer transition-colors"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Choose File
                    </label>
                    {coverLetterFile && (
                      <div className="flex items-center space-x-2 text-sm text-green-600">
                        <FileText className="w-4 h-4" />
                        <span>{coverLetterFile.name}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={!isFormValid || isSubmitting}
              className={`w-full sm:w-auto px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 ${
                isFormValid && !isSubmitting
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Submitting...</span>
                </div>
              ) : (
                'Submit Your Resume'
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}