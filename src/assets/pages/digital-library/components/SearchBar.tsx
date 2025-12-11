import { useState } from 'react';
import Button from '../../../../components/ui/Button';
import type { SearchFilters } from '../types';

interface SearchBarProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
  onSearch: () => void;
}

const SearchBar = ({ filters, onFiltersChange, onSearch }: SearchBarProps) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const genreOptions = [
    { value: 'all', label: 'All Genres' },
    { value: 'fiction', label: 'Fiction' },
    { value: 'non-fiction', label: 'Non-Fiction' },
    { value: 'science', label: 'Science' },
    { value: 'history', label: 'History' },
    { value: 'biography', label: 'Biography' },
    { value: 'poetry', label: 'Poetry' },
    { value: 'drama', label: 'Drama' }
  ];

  const subjectOptions = [
    { value: 'all', label: 'All Subjects' },
    { value: 'mathematics', label: 'Mathematics' },
    { value: 'english', label: 'English' },
    { value: 'science', label: 'Science' },
    { value: 'social-studies', label: 'Social Studies' },
    { value: 'literature', label: 'Literature' },
    { value: 'arts', label: 'Arts' }
  ];

  const gradeLevelOptions = [
    { value: 'all', label: 'All Grades' },
    { value: 'primary-1-3', label: 'Primary 1-3' },
    { value: 'primary-4-6', label: 'Primary 4-6' },
    { value: 'jhs-1-3', label: 'JHS 1-3' },
    { value: 'shs-1-3', label: 'SHS 1-3' }
  ];

  const readingLevelOptions = [
    { value: 'all', label: 'All Levels' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ];

  const availabilityOptions = [
    { value: 'all', label: 'All Books' },
    { value: 'available', label: 'Available Only' },
    { value: 'borrowed', label: 'Borrowed Only' }
  ];

  const formatOptions = [
    { value: 'all', label: 'All Formats' },
    { value: 'physical', label: 'Physical Books' },
    { value: 'digital', label: 'Digital Books' }
  ];

  const handleInputChange = (field: keyof SearchFilters, value: string | boolean) => {
    onFiltersChange({ ...filters, [field]: value });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-soft">
      <div className="flex flex-col lg:flex-row gap-3 mb-3">
        <div className="flex-1">
          <input
            type="search"
            placeholder="Search by title, author, ISBN, or subject..."
            value={filters.query}
            onChange={(e) => handleInputChange('query', e.target.value)}
            className="w-full px-3 py-2 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant="default"
            iconName="Search"
            iconPosition="left"
            onClick={onSearch}
          >
            Search
          </Button>
          <Button
            variant="outline"
            iconName={showAdvanced ? 'ChevronUp' : 'ChevronDown'}
            iconPosition="right"
            onClick={() => setShowAdvanced(!showAdvanced)}
          >
            Filters
          </Button>
        </div>
      </div>

      {showAdvanced && (
        <div className="pt-3 border-t border-border">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="text-xs font-caption text-muted-foreground uppercase tracking-wider mb-2 block">Genre</label>
              <select
                value={filters.genre}
                onChange={(e) => handleInputChange('genre', e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {genreOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-caption text-muted-foreground uppercase tracking-wider mb-2 block">Subject</label>
              <select
                value={filters.subject}
                onChange={(e) => handleInputChange('subject', e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {subjectOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-caption text-muted-foreground uppercase tracking-wider mb-2 block">Grade Level</label>
              <select
                value={filters.gradeLevel}
                onChange={(e) => handleInputChange('gradeLevel', e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {gradeLevelOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-caption text-muted-foreground uppercase tracking-wider mb-2 block">Reading Level</label>
              <select
                value={filters.readingLevel}
                onChange={(e) => handleInputChange('readingLevel', e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {readingLevelOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-caption text-muted-foreground uppercase tracking-wider mb-2 block">Availability</label>
              <select
                value={filters.availability}
                onChange={(e) => handleInputChange('availability', e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {availabilityOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-caption text-muted-foreground uppercase tracking-wider mb-2 block">Format</label>
              <select
                value={filters.format}
                onChange={(e) => handleInputChange('format', e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {formatOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.teacherRecommended}
                onChange={(e) => handleInputChange('teacherRecommended', e.target.checked)}
                className="w-4 h-4 rounded border-input focus:ring-2 focus:ring-ring"
              />
              <span className="text-sm text-foreground">Teacher Recommended Only</span>
            </label>
            <Button
              variant="outline"
              iconName="RotateCcw"
              iconPosition="left"
              onClick={() => onFiltersChange({
                query: '',
                genre: 'all',
                subject: 'all',
                gradeLevel: 'all',
                readingLevel: 'all',
                availability: 'all',
                format: 'all',
                teacherRecommended: false
              })}
            >
              Reset Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;