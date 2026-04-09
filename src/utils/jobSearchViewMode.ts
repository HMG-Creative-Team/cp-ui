export type JobSearchViewMode = 'split' | 'grid' | 'list';

export function readJobSearchViewMode(newKey: string, legacyKey: string): JobSearchViewMode {
  const v = localStorage.getItem(newKey);
  if (v === 'split' || v === 'grid' || v === 'list') {
    return v;
  }
  const legacy = localStorage.getItem(legacyKey);
  if (legacy === 'grid') return 'grid';
  if (legacy === 'list') return 'split';
  return 'split';
}

export function writeJobSearchViewMode(newKey: string, mode: JobSearchViewMode) {
  localStorage.setItem(newKey, mode);
}

export function jobsContentColumnClass(
  viewMode: JobSearchViewMode,
  showFilters: boolean
): string {
  if (viewMode === 'split') {
    return showFilters ? 'lg:col-span-4 order-2' : 'lg:col-span-5';
  }
  return showFilters ? 'lg:col-span-9 order-2' : 'lg:col-span-12';
}

export function jobDetailsPanelColumnClass(showFilters: boolean): string {
  return showFilters ? 'lg:col-span-5 order-3' : 'lg:col-span-7';
}
