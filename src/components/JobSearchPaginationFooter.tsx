import { Pagination } from './Pagination';

const PAGE_SIZE_OPTIONS = [5, 10, 25, 50] as const;

interface JobSearchPaginationFooterProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (size: number) => void;
}

export function JobSearchPaginationFooter({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
}: JobSearchPaginationFooterProps) {
  if (totalItems === 0) return null;

  return (
    <div className="mt-8 flex flex-wrap items-center justify-end gap-4">
      <label className="flex items-center gap-2 text-sm text-gray-700">
        <span className="whitespace-nowrap">Show</span>
        <select
          value={itemsPerPage}
          onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
          className="rounded-lg border border-gray-200 bg-white py-2 pl-3 pr-8 text-sm font-medium text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          aria-label="Number of results per page"
        >
          {PAGE_SIZE_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
        <span className="whitespace-nowrap text-gray-500">per page</span>
      </label>
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
          className="justify-end"
        />
      )}
    </div>
  );
}
