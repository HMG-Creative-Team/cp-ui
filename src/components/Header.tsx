import React from 'react';
import { Search, UserPlus, LogIn, LogOut, Bookmark, Bell, User, Briefcase, ChevronDown, FileText, Clock, Settings, MapPin } from 'lucide-react';
import { LoginModal } from './LoginModal';
import { SignupModal } from './SignupModal';

interface HeaderProps {
  onNewSearch: () => void;
  onBrowseJobs: () => void;
  onShowJobAlerts?: () => void;
  onShowSavedJobs?: () => void;
  onShowSubmitResume?: () => void;
  onShowProfile?: (section?: string) => void;
  onShowMapSearch?: () => void;
}

export function Header({ onNewSearch, onBrowseJobs, onShowJobAlerts, onShowSavedJobs, onShowSubmitResume, onShowProfile, onShowMapSearch }: HeaderProps) {
  // This would typically come from your auth context/state management
  const isLoggedIn = false; // Change this to true to see the logged-in state
  const [showLoginModal, setShowLoginModal] = React.useState(false);
  const [showSignupModal, setShowSignupModal] = React.useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const profileDropdownRef = React.useRef<HTMLDivElement>(null);
  
  // Map Search add-on setting - set to true to enable Map Search
  const isMapSearchEnabled = true;

  // Handle click outside to close dropdown
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target as Node)) {
        setShowProfileDropdown(false);
      }
    };

    if (showProfileDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showProfileDropdown]);

  // Handle keyboard navigation
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      setShowProfileDropdown(false);
    }
  };

  const toggleProfileDropdown = () => {
    setShowProfileDropdown(!showProfileDropdown);
  };

  const handleProfileMenuClick = (section?: string) => {
    setShowProfileDropdown(false);
    if (section) {
      onShowProfile?.(section);
    }
  };

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Navigation - Right Aligned */}
          <nav className="hidden lg:flex space-x-6 ml-auto">
            <button 
              onClick={onBrowseJobs}
              className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
            >
              <Search className="w-4 h-4 mr-2" />
              Browse Jobs
            </button>
            <button 
              onClick={onNewSearch}
              className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
            >
              <Briefcase className="w-4 h-4 mr-2" />
              New Search
            </button>
            <button 
              onClick={onShowSavedJobs}
              className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
            >
              <Bookmark className="w-4 h-4 mr-2" />
              Saved Jobs
            </button>
            <button 
              onClick={onShowJobAlerts}
              className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
            >
              <Bell className="w-4 h-4 mr-2" />
              Job Alerts
            </button>
            {onShowSubmitResume && (
              <button 
                type="button"
                onClick={onShowSubmitResume}
                className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
              >
                <FileText className="w-4 h-4 mr-2" />
                Submit Resume
              </button>
            )}
            {isMapSearchEnabled && (
              <button 
                onClick={onShowMapSearch}
                className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
              >
                <MapPin className="w-4 h-4 mr-2" />
                Map Search
              </button>
            )}
            <div className="relative" ref={profileDropdownRef}>
              <button 
                onClick={toggleProfileDropdown}
                onKeyDown={handleKeyDown}
                className={`flex items-center px-3 py-2 text-sm font-medium transition-all duration-200 rounded-lg ${
                  showProfileDropdown 
                    ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
                aria-expanded={showProfileDropdown}
                aria-haspopup="true"
                aria-label="Profile menu"
              >
                <User className="w-4 h-4 mr-2" />
                Profile
                <ChevronDown className={`w-3 h-3 ml-1 transition-transform duration-200 ${
                  showProfileDropdown ? 'rotate-180' : ''
                }`} />
              </button>
              
              {showProfileDropdown && (
                <div 
                  className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-50 animate-in fade-in-0 zoom-in-95 duration-200"
                  role="menu"
                  aria-orientation="vertical"
                  aria-labelledby="profile-menu-button"
                >
                  <div className="py-2" onKeyDown={handleKeyDown}>
                    <button
                      onClick={() => handleProfileMenuClick('personal-information')}
                      className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors focus:bg-blue-50 focus:text-blue-700 focus:outline-none"
                      role="menuitem"
                      tabIndex={0}
                    >
                      <User className="w-4 h-4 mr-3 inline" />
                      Personal Information
                    </button>
                    <button
                      onClick={() => handleProfileMenuClick('resume')}
                      className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors focus:bg-blue-50 focus:text-blue-700 focus:outline-none"
                      role="menuitem"
                      tabIndex={0}
                    >
                      <FileText className="w-4 h-4 mr-3 inline" />
                      Resume
                    </button>
                    <button
                      onClick={() => handleProfileMenuClick('application-history')}
                      className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors focus:bg-blue-50 focus:text-blue-700 focus:outline-none"
                      role="menuitem"
                      tabIndex={0}
                    >
                      <Clock className="w-4 h-4 mr-3 inline" />
                      Application History
                    </button>
                    <button
                      onClick={() => handleProfileMenuClick('preferences')}
                      className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors focus:bg-blue-50 focus:text-blue-700 focus:outline-none"
                      role="menuitem"
                      tabIndex={0}
                    >
                      <Settings className="w-4 h-4 mr-3 inline" />
                      Preferences
                    </button>
                    <hr className="my-2 border-gray-100" />
                    <button
                      onClick={() => {
                        setShowProfileDropdown(false);
                        /* Handle logout */
                      }}
                      className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors focus:bg-red-50 focus:text-red-700 focus:outline-none"
                      role="menuitem"
                      tabIndex={0}
                    >
                      <LogOut className="w-4 h-4 mr-3 inline" />
                      Log Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {!isLoggedIn ? (
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => setShowLoginModal(true)}
                  className="flex items-center text-gray-600 hover:text-gray-900 px-4 py-2 text-sm font-medium transition-colors"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Log In
                </button>
                <button className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  <UserPlus 
                    className="w-4 h-4 mr-2" 
                    onClick={() => setShowSignupModal(true)}
                  />
                  <span onClick={() => setShowSignupModal(true)}>Sign Up</span>
                </button>
              </div>
            ) : (
              <button className="flex items-center text-gray-600 hover:text-gray-900 px-4 py-2 text-sm font-medium transition-colors">
                <LogOut className="w-4 h-4 mr-2" />
                Log Out
              </button>
            )}
            
            {/* Mobile menu button */}
            <button
              type="button"
              className="lg:hidden flex items-center p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle mobile menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation Menu - Hidden by default, would be toggled with state */}
        <div className={`lg:hidden border-t border-gray-200 py-4 ${mobileMenuOpen ? 'block' : 'hidden'}`}>
          <nav className="space-y-2">
            <button 
              onClick={onBrowseJobs}
              className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors w-full text-left"
            >
              <Search className="w-4 h-4 mr-3" />
              Browse Jobs
            </button>
            <button 
              onClick={onNewSearch}
              className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors w-full text-left"
            >
              <Briefcase className="w-4 h-4 mr-3" />
              New Search
            </button>
            <button 
              onClick={onShowSavedJobs}
              className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors w-full text-left"
            >
              <Bookmark className="w-4 h-4 mr-3" />
              Saved Jobs
            </button>
            <button 
              onClick={onShowJobAlerts}
              className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors w-full text-left"
            >
              <Bell className="w-4 h-4 mr-3" />
              Job Alerts
            </button>
            {onShowSubmitResume && (
              <button 
                type="button"
                onClick={() => { setMobileMenuOpen(false); onShowSubmitResume(); }}
                className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors w-full text-left"
              >
                <FileText className="w-4 h-4 mr-3" />
                Submit Resume
              </button>
            )}
            {isMapSearchEnabled && (
              <button 
                onClick={onShowMapSearch}
                className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors w-full text-left"
              >
                <MapPin className="w-4 h-4 mr-3" />
                Map Search
              </button>
            )}
            <button 
              onClick={() => { setMobileMenuOpen(false); onShowProfile?.('personal-information'); }}
              className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors w-full text-left"
            >
              <User className="w-4 h-4 mr-3" />
              Profile
            </button>
            {isLoggedIn && (
              <div className="border-t border-gray-200 pt-4 mt-4">
                <button className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors w-full text-left">
                  <LogOut className="w-4 h-4 mr-3" />
                  Log Out
                </button>
              </div>
            )}
            {!isLoggedIn && (
              <div className="border-t border-gray-200 pt-4 mt-4 space-y-2">
                <button 
                  onClick={() => { setMobileMenuOpen(false); setShowLoginModal(true); }}
                  className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors w-full text-left"
                >
                  <LogIn className="w-4 h-4 mr-3" />
                  Log In
                </button>
                <button 
                  onClick={() => { setMobileMenuOpen(false); setShowSignupModal(true); }}
                  className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors w-full text-left"
                >
                  <UserPlus className="w-4 h-4 mr-3" />
                  Sign Up
                </button>
              </div>
            )}
          </nav>
        </div>
        
        {/* Login Modal */}
        <LoginModal 
          isOpen={showLoginModal} 
          onClose={() => setShowLoginModal(false)} 
          onSwitchToSignup={() => {
            setShowLoginModal(false);
            setShowSignupModal(true);
          }}
        />
        
        {/* Signup Modal */}
        <SignupModal 
          isOpen={showSignupModal} 
          onClose={() => setShowSignupModal(false)}
          onSwitchToLogin={() => {
            setShowSignupModal(false);
            setShowLoginModal(true);
          }}
        />
      </div>
    </header>
  );
}