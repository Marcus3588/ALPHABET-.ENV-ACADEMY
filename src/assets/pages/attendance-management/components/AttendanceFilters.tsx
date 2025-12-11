import { useState } from 'react';
import Icon from '../../../../components/ui/Icon';
import Button from '../../../../components/ui/Button';
import type { AttendanceFilter } from '../types';

interface AttendanceFiltersProps {
  filter: AttendanceFilter;
  onFilterChange: (filter: AttendanceFilter) => void;
  onExport: () => void;
}

const AttendanceFilters = ({ filter, onFilterChange, onExport }: AttendanceFiltersProps) => {
  const [showFilters, setShowFilters] = useState(false);

  const handleDateRangeChange = (type: 'start' | 'end', value: string) => {
    onFilterChange({
      ...filter,
      dateRange: {
        ...filter.dateRange,
        [type]: value
      }
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="Filter" size={20} color="var(--color-primary)" />
          <h3 className="text-sm font-heading font-semibold text-foreground">
            Filters & Export
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            iconName={showFilters ? 'ChevronUp' : 'ChevronDown'}
            onClick={() => setShowFilters(!showFilters)}
          >
            {showFilters ? 'Hide' : 'Show'} Filters
          </Button>
          <Button
            variant="outline"
            iconName="Download"
            onClick={onExport}
          >
            Export Report
          </Button>
        </div>
      </div>

      {showFilters && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-border">
          <div>
            <label className="text-xs font-caption text-muted-foreground uppercase tracking-wider mb-2 block">
              Status Filter
            </label>
            <select
              value={filter.status}
              onChange={(e) => onFilterChange({ ...filter, status: e.target.value as AttendanceFilter['status'] })}
              className="w-full px-3 py-2 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="all">All</option>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
              <option value="late">Late</option>
              <option value="excused">Excused</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-caption text-muted-foreground uppercase tracking-wider mb-2 block">
              Start Date
            </label>
            <input
              type="date"
              value={filter.dateRange.start}
              onChange={(e) => handleDateRangeChange('start', e.target.value)}
              className="w-full px-3 py-2 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label className="text-xs font-caption text-muted-foreground uppercase tracking-wider mb-2 block">
              End Date
            </label>
            <input
              type="date"
              value={filter.dateRange.end}
              onChange={(e) => handleDateRangeChange('end', e.target.value)}
              className="w-full px-3 py-2 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="flex items-end">
            <Button
              variant="outline"
              iconName="RotateCcw"
              onClick={() => onFilterChange({
                classId: '',
                section: '',
                dateRange: {
                  start: new Date().toISOString().split('T')[0],
                  end: new Date().toISOString().split('T')[0]
                },
                status: 'all'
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

export default AttendanceFilters;