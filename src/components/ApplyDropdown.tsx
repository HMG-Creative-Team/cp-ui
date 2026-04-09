import { useState, useRef, useEffect } from 'react';
import { ChevronDown, FileText } from 'lucide-react';
import { ApplyModal } from './ApplyModal';

// Social Media Icons
const IndeedIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v-.07zM17.9 17.39c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
}

interface ApplyDropdownProps {
  job: Job;
  className?: string;
  fullWidth?: boolean;
  /** Align the menu panel (e.g. `right` for the last column in a table). */
  menuPosition?: 'left' | 'right';
}

export function ApplyDropdown({ job, className = '', fullWidth = false, menuPosition = 'left' }: ApplyDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen]);

  const handleApplyNow = () => {
    setShowApplyModal(true);
    setIsOpen(false);
  };

  const handleApplyWithIndeed = () => {
    // Open Indeed application in new tab
    const indeedUrl = `https://www.indeed.com/jobs?q=${encodeURIComponent(job.title)}&l=${encodeURIComponent(job.company)}`;
    window.open(indeedUrl, '_blank');
    setIsOpen(false);
  };

  const handleApplyWithLinkedIn = () => {
    // Open LinkedIn Jobs in new tab
    const linkedInUrl = `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(job.title)}&location=${encodeURIComponent(job.company)}`;
    window.open(linkedInUrl, '_blank');
    setIsOpen(false);
  };

  return (
    <>
      <div className="relative" ref={dropdownRef}>
        <button
          ref={buttonRef}
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-200 shadow-sm hover:shadow-md ${
            fullWidth ? 'w-full' : ''
          } ${className}`}
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          Apply
          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <div
            className={`absolute top-full mt-2 w-full min-w-[200px] bg-white border border-gray-200 rounded-lg shadow-lg z-50 animate-in fade-in-0 zoom-in-95 duration-200 ${
              menuPosition === 'right' ? 'right-0 left-auto' : 'left-0'
            }`}
          >
            <div className="py-2" role="menu" aria-orientation="vertical">
              <button
                onClick={handleApplyNow}
                className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors focus:bg-blue-50 focus:text-blue-700 focus:outline-none flex items-center"
                role="menuitem"
                tabIndex={0}
              >
                <FileText className="w-4 h-4 mr-3 text-gray-400" />
                Apply Now
              </button>
              
              <button
                onClick={handleApplyWithIndeed}
                className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors focus:bg-blue-50 focus:text-blue-700 focus:outline-none flex items-center"
                role="menuitem"
                tabIndex={0}
              >
                <IndeedIcon className="w-4 h-4 mr-3" />
                Apply with Indeed
              </button>
              
              <button
                onClick={handleApplyWithLinkedIn}
                className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors focus:bg-blue-50 focus:text-blue-700 focus:outline-none flex items-center"
                role="menuitem"
                tabIndex={0}
              >
                <LinkedInIcon className="w-4 h-4 mr-3" />
                Apply with LinkedIn
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Apply Modal */}
      <ApplyModal
        isOpen={showApplyModal}
        onClose={() => setShowApplyModal(false)}
        job={job}
      />
    </>
  );
}