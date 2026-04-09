import React, { useState } from 'react';
import { Upload, FileText, Save, Check, Download, Eye } from 'lucide-react';

export function ResumePage() {
  const [currentResume, setCurrentResume] = useState('John_Doe_Resume_2024.pdf');
  const [newResumeFile, setNewResumeFile] = useState<File | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setNewResumeFile(file);
    }
  };

  const handleSave = () => {
    // Save logic would go here
    if (newResumeFile) {
      setCurrentResume(newResumeFile.name);
      setNewResumeFile(null);
    }
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleDownload = () => {
    // Download logic would go here
    console.log('Downloading resume:', currentResume);
  };

  const handlePreview = () => {
    // Preview logic would go here
    console.log('Previewing resume:', currentResume);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Resume</h2>
        <p className="text-gray-600">Manage your resume and keep it up to date.</p>
      </div>

      <div className="space-y-8">
        {/* Current Resume */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Current Resume</h3>
          <div className="border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{currentResume}</h4>
                  <p className="text-sm text-gray-600">Uploaded on December 15, 2024</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={handlePreview}
                  className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </button>
                <button
                  onClick={handleDownload}
                  className="flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Upload New Resume */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Upload New Resume</h3>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
            <div className="space-y-4">
              <div className="flex justify-center">
                <Upload className="w-12 h-12 text-gray-400" />
              </div>
              
              <div>
                <p className="text-gray-700 font-medium mb-2">
                  Upload a new resume to replace your current one
                </p>
                <p className="text-sm text-gray-500 mb-6">
                  Supported formats: PDF, DOC, DOCX (Max size: 5MB)
                </p>
                
                <input
                  type="file"
                  id="resume-upload"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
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
              
              {newResumeFile && (
                <div className="flex items-center justify-center space-x-2 text-sm text-green-600 bg-green-50 rounded-lg p-3">
                  <FileText className="w-4 h-4" />
                  <span>New file selected: {newResumeFile.name}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Resume Tips */}
        <div className="bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Resume Tips</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start">
              <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              Keep your resume updated with your latest experience and skills
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              Use keywords from job descriptions to improve your match rate
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              Ensure your contact information is current and professional
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              Save your resume as a PDF to preserve formatting
            </li>
          </ul>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={handleSave}
            disabled={!newResumeFile}
            className={`flex items-center px-8 py-3 rounded-lg font-semibold transition-all duration-200 ${
              isSaved
                ? 'bg-green-600 text-white'
                : newResumeFile
                ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isSaved ? (
              <>
                <Check className="w-5 h-5 mr-2" />
                Saved!
              </>
            ) : (
              <>
                <Save className="w-5 h-5 mr-2" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}