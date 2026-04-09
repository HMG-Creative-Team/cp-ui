import { useState } from 'react';
import { Save, Check, Bell, Mail, MessageSquare } from 'lucide-react';

export function PreferencesPage() {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [frequency, setFrequency] = useState('daily');
  const [jobTypes, setJobTypes] = useState<string[]>(['full-time', 'remote']);
  const [salaryRange, setSalaryRange] = useState({ min: 80000, max: 150000 });
  const [locations, setLocations] = useState(['San Francisco, CA', 'Remote']);
  const [isSaved, setIsSaved] = useState(false);

  const handleJobTypeChange = (type: string) => {
    setJobTypes(prev => 
      prev.includes(type) 
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const handleSave = () => {
    // Save logic would go here
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Preferences</h2>
        <p className="text-gray-600">Customize your job alert preferences and notification settings.</p>
      </div>

      <form className="space-y-8">
        {/* Notification Preferences */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Notification Preferences</h3>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="emailAlerts"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-2"
                />
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <div className="flex-1">
                <label htmlFor="emailAlerts" className="text-sm font-medium text-gray-900">
                  Email Notifications
                </label>
                <p className="text-sm text-gray-600">
                  Receive job alerts and updates via email
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="smsAlerts"
                  checked={smsAlerts}
                  onChange={(e) => setSmsAlerts(e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-2"
                />
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <div className="flex-1">
                <label htmlFor="smsAlerts" className="text-sm font-medium text-gray-900">
                  SMS Notifications
                </label>
                <p className="text-sm text-gray-600">
                  Get text messages for urgent job matches
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="pushNotifications"
                  checked={pushNotifications}
                  onChange={(e) => setPushNotifications(e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-2"
                />
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Bell className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <div className="flex-1">
                <label htmlFor="pushNotifications" className="text-sm font-medium text-gray-900">
                  Push Notifications
                </label>
                <p className="text-sm text-gray-600">
                  Browser notifications for new job opportunities
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Frequency Settings */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Alert Frequency</h3>
          <div className="space-y-3">
            {[
              { value: 'immediate', label: 'Immediate', description: 'Get notified as soon as new jobs are posted' },
              { value: 'daily', label: 'Daily Digest', description: 'Receive a summary of new jobs once per day' },
              { value: 'weekly', label: 'Weekly Summary', description: 'Get a weekly roundup of job opportunities' }
            ].map((option) => (
              <label key={option.value} className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="frequency"
                  value={option.value}
                  checked={frequency === option.value}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="mt-1 text-blue-600 focus:ring-blue-500 focus:ring-2"
                />
                <div>
                  <div className="text-sm font-medium text-gray-900">{option.label}</div>
                  <div className="text-sm text-gray-600">{option.description}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Job Preferences */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Job Preferences</h3>
          
          {/* Job Types */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-900 mb-3">
              Job Types
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { value: 'full-time', label: 'Full-time' },
                { value: 'part-time', label: 'Part-time' },
                { value: 'contract', label: 'Contract' },
                { value: 'remote', label: 'Remote' },
                { value: 'freelance', label: 'Freelance' },
                { value: 'internship', label: 'Internship' }
              ].map((type) => (
                <label key={type.value} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={jobTypes.includes(type.value)}
                    onChange={() => handleJobTypeChange(type.value)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-2"
                  />
                  <span className="text-sm text-gray-700">{type.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Salary Range */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-900 mb-3">
              Salary Range
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Minimum</label>
                <input
                  type="number"
                  value={salaryRange.min}
                  onChange={(e) => setSalaryRange(prev => ({ ...prev, min: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900"
                  placeholder="80,000"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Maximum</label>
                <input
                  type="number"
                  value={salaryRange.max}
                  onChange={(e) => setSalaryRange(prev => ({ ...prev, max: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900"
                  placeholder="150,000"
                />
              </div>
            </div>
          </div>

          {/* Preferred Locations */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-3">
              Preferred Locations
            </label>
            <div className="space-y-2">
              {locations.map((location, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">{location}</span>
                  <button
                    type="button"
                    onClick={() => setLocations(prev => prev.filter((_, i) => i !== index))}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-600 hover:border-gray-400 hover:text-gray-700 transition-colors"
              >
                + Add Location
              </button>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={handleSave}
            className={`flex items-center px-8 py-3 rounded-lg font-semibold transition-all duration-200 ${
              isSaved
                ? 'bg-green-600 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg'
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
                Save Preferences
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}