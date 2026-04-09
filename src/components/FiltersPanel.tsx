import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export function FiltersPanel() {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['jobType', 'experience', 'salary'])
  );

  const toggleSection = (section: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(section)) {
        newSet.delete(section);
      } else {
        newSet.add(section);
      }
      return newSet;
    });
  };

  const FilterSection = ({ 
    title, 
    section, 
    children 
  }: { 
    title: string; 
    section: string; 
    children: React.ReactNode;
  }) => (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={() => toggleSection(section)}
        className="w-full flex items-center justify-between py-4 text-left hover:bg-gray-50 px-4"
      >
        <span className="font-medium text-gray-900">{title}</span>
        {expandedSections.has(section) ? (
          <ChevronUp className="w-4 h-4 text-gray-500" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-500" />
        )}
      </button>
      {expandedSections.has(section) && (
        <div className="px-4 pb-4">
          {children}
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      <div className="p-6 border-b border-gray-100">
        <h2 className="font-semibold text-gray-900 text-lg">Filters</h2>
      </div>

      <FilterSection title="Job Type" section="jobType">
        <div className="space-y-3">
          {['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'].map((type) => (
            <label key={type} className="flex items-center">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-2"
              />
              <span className="ml-3 text-sm text-gray-700">{type}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Experience Level" section="experience">
        <div className="space-y-3">
          {['Entry Level', '1-2 years', '3-5 years', '5+ years', '10+ years'].map((level) => (
            <label key={level} className="flex items-center">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-2"
              />
              <span className="ml-3 text-sm text-gray-700">{level}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Salary Range" section="salary">
        <div className="space-y-3">
          {['$40k - $60k', '$60k - $80k', '$80k - $120k', '$120k - $160k', '$160k+'].map((range) => (
            <label key={range} className="flex items-center">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-2"
              />
              <span className="ml-3 text-sm text-gray-700">{range}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Remote Options" section="remote">
        <div className="space-y-3">
          {['Remote Only', 'Hybrid', 'On-site', 'Flexible'].map((option) => (
            <label key={option} className="flex items-center">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-2"
              />
              <span className="ml-3 text-sm text-gray-700">{option}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Company Size" section="companySize">
        <div className="space-y-3">
          {['Startup (1-50)', 'Small (51-200)', 'Medium (201-1000)', 'Large (1000+)'].map((size) => (
            <label key={size} className="flex items-center">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-2"
              />
              <span className="ml-3 text-sm text-gray-700">{size}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      <div className="p-6 border-t border-gray-100">
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-all duration-200">
          Apply Filters
        </button>
        <button className="w-full text-gray-600 hover:text-gray-800 py-2 px-4 text-sm font-medium mt-3 underline">
          Clear All
        </button>
      </div>
    </div>
  );
}