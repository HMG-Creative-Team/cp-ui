import { useState } from 'react';
import { Heart, MapPin } from 'lucide-react';
import { ApplyDropdown } from './ApplyDropdown';
import { InstantInterviewPill } from './InstantInterviewPill';

export interface JobsTableJob {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  experience: string;
  featured: boolean;
  remote: boolean;
  posted: string;
  description: string;
  skills: string[];
  saved: boolean;
  instantInterview?: boolean;
}

interface JobsTableViewProps {
  jobs: JobsTableJob[];
  savedJobIds: Set<number>;
  onToggleSave: (jobId: number) => void;
  onJobTitleClick?: (jobId: number) => void;
  onLocationClick?: (location: string) => void;
  onCategoryClick?: (category: string) => void;
}

/** Derives a browse category from title and skills (mock data has no category field). */
export function deriveJobCategory(job: Pick<JobsTableJob, 'title' | 'skills'>): string {
  const t = job.title.toLowerCase();
  const skillBlob = job.skills.join(' ').toLowerCase();

  if (t.includes('nurse') || t.includes('healthcare') || t.includes('clinical')) return 'Healthcare';
  if (
    t.includes('designer') ||
    t.includes('ux') ||
    t.includes('ui/ux') ||
    skillBlob.includes('figma') ||
    skillBlob.includes('sketch')
  ) {
    return 'Creative';
  }
  if (
    t.includes('marketing') ||
    t.includes('growth') ||
    t.includes('brand') ||
    t.includes('content marketer')
  ) {
    return 'Marketing';
  }
  if (t.includes('sales') || t.includes('account executive') || t.includes('business development')) {
    return 'Sales';
  }
  if (
    t.includes('financial') ||
    (t.includes('accountant') && !t.includes('executive')) ||
    (t.includes('analyst') && t.includes('financial'))
  ) {
    return 'Finance';
  }
  if (t.includes('product manager') || t.includes('program manager')) return 'Management';
  if (
    t.includes('engineer') ||
    t.includes('developer') ||
    t.includes('devops') ||
    t.includes('scientist') ||
    t.includes('full stack') ||
    t.includes('backend') ||
    t.includes('frontend') ||
    t.includes('mobile developer')
  ) {
    return 'Technology';
  }
  if (t.includes('analyst')) return 'Technology';
  return 'Technology';
}

function descriptionExcerpt(text: string, maxChars = 160): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxChars) return normalized;
  const slice = normalized.slice(0, maxChars);
  const lastSpace = slice.lastIndexOf(' ');
  const end = lastSpace > 40 ? lastSpace : maxChars;
  return `${slice.slice(0, end).trimEnd()}…`;
}

export function JobsTableView({
  jobs,
  savedJobIds,
  onToggleSave,
  onJobTitleClick,
  onLocationClick,
  onCategoryClick,
}: JobsTableViewProps) {
  const [expandedDescriptions, setExpandedDescriptions] = useState<Set<number>>(new Set());

  const toggleDescriptionExpanded = (jobId: number) => {
    setExpandedDescriptions((prev) => {
      const next = new Set(prev);
      if (next.has(jobId)) next.delete(jobId);
      else next.add(jobId);
      return next;
    });
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="min-w-full text-left text-sm">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-600">
            <th scope="col" className="px-4 py-3 whitespace-nowrap">
              Job title
            </th>
            <th scope="col" className="px-4 py-3 whitespace-nowrap hidden lg:table-cell">
              Location
            </th>
            <th scope="col" className="px-4 py-3 whitespace-nowrap hidden sm:table-cell">
              Type
            </th>
            <th scope="col" className="px-4 py-3 whitespace-nowrap hidden xl:table-cell">
              Salary
            </th>
            <th scope="col" className="px-4 py-3 min-w-[12rem] max-w-md">
              Description
            </th>
            <th scope="col" className="px-4 py-3 text-right whitespace-nowrap w-px">
              Apply
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {jobs.map((job) => {
            const isSaved = savedJobIds.has(job.id);
            const category = deriveJobCategory(job);
            const descriptionNormalized = job.description.replace(/\s+/g, ' ').trim();
            const descriptionPreview = descriptionExcerpt(job.description);
            const descriptionIsTruncated = descriptionPreview.endsWith('…');
            const descriptionExpanded = expandedDescriptions.has(job.id);
            return (
              <tr
                key={job.id}
                className={`transition-colors hover:bg-gray-50/80 ${
                  job.featured ? 'bg-orange-50/40' : ''
                }`}
              >
                <td className="px-4 py-3 align-top">
                  <div className="flex min-w-[12rem] items-start gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleSave(job.id)}
                      className={`shrink-0 rounded-lg p-1.5 transition-colors mt-0.5 ${
                        isSaved
                          ? 'bg-red-50 text-red-600'
                          : 'text-gray-400 hover:bg-red-50 hover:text-red-500'
                      }`}
                      aria-label={isSaved ? 'Remove from saved jobs' : 'Save job'}
                    >
                      <Heart className={`h-4 w-4 sm:h-5 sm:w-5 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                    <div className="min-w-0 flex-1 flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex min-w-0 max-w-full flex-nowrap items-center gap-1.5">
                          {onJobTitleClick ? (
                            <button
                              type="button"
                              onClick={() => onJobTitleClick(job.id)}
                              className="min-w-0 truncate text-left font-semibold text-blue-600 underline-offset-2 hover:text-blue-700 hover:underline"
                            >
                              {job.title}
                            </button>
                          ) : (
                            <span className="min-w-0 truncate font-semibold text-gray-900">{job.title}</span>
                          )}
                          {job.instantInterview && <InstantInterviewPill />}
                        </span>
                      </div>
                      <div className="text-xs font-medium text-gray-500">
                        {onCategoryClick ? (
                          <button
                            type="button"
                            onClick={() => onCategoryClick(category)}
                            className="text-left text-gray-500 hover:text-blue-600 transition-colors"
                          >
                            {category}
                          </button>
                        ) : (
                          <span>{category}</span>
                        )}
                      </div>
                      {(job.remote || job.featured) && (
                        <div className="flex flex-wrap items-center gap-2">
                          {job.remote && (
                            <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                              Remote
                            </span>
                          )}
                          {job.featured && (
                            <span className="inline-flex items-center rounded-full bg-orange-100 px-2 py-0.5 text-xs font-medium text-orange-800">
                              Hot
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 align-top text-gray-600 hidden lg:table-cell">
                  {onLocationClick && !job.remote ? (
                    <button
                      type="button"
                      onClick={() => onLocationClick(job.location)}
                      className="inline-flex items-center gap-1 text-left text-blue-600 hover:text-blue-700 underline-offset-2 hover:underline"
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-gray-400" />
                      <span className="truncate max-w-[10rem]">{job.location}</span>
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 truncate max-w-[10rem]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-gray-400" />
                      {job.location}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 align-top text-gray-600 hidden sm:table-cell whitespace-nowrap">
                  {job.type}
                </td>
                <td className="px-4 py-3 align-top text-gray-600 hidden xl:table-cell whitespace-nowrap">
                  {job.salary}
                </td>
                <td className="px-4 py-3 align-top text-gray-600 min-w-[12rem] max-w-md">
                  <p className="text-sm leading-relaxed text-gray-600">
                    {descriptionExpanded ? (
                      <>
                        {descriptionNormalized}{' '}
                        {descriptionIsTruncated && (
                          <button
                            type="button"
                            className="inline font-medium text-blue-600 hover:text-blue-700 underline-offset-2 hover:underline"
                            onClick={() => toggleDescriptionExpanded(job.id)}
                            aria-expanded={true}
                          >
                            Read less
                          </button>
                        )}
                      </>
                    ) : descriptionIsTruncated ? (
                      <>
                        {descriptionPreview}{' '}
                        <button
                          type="button"
                          className="inline font-medium text-blue-600 hover:text-blue-700 underline-offset-2 hover:underline"
                          onClick={() => toggleDescriptionExpanded(job.id)}
                          aria-expanded={false}
                        >
                          Read more
                        </button>
                      </>
                    ) : (
                      descriptionNormalized
                    )}
                  </p>
                </td>
                <td className="px-4 py-3 align-top text-right whitespace-nowrap">
                  <div className="inline-flex justify-end">
                    <ApplyDropdown
                      job={{
                        id: job.id,
                        title: job.title,
                        company: job.company,
                        location: job.location,
                      }}
                      menuPosition="right"
                      className="py-2 px-3 text-sm"
                    />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
