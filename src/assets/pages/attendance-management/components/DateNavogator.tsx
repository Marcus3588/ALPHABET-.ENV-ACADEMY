import { useState } from 'react';
import Icon from '../../../../components/ui/Icon';
import Button from '../../../../components/ui/Button';

interface DateNavigatorProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
}

const DateNavigator = ({ selectedDate, onDateChange }: DateNavigatorProps) => {
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handlePreviousDay = () => {
    const date = new Date(selectedDate);
    date.setDate(date.getDate() - 1);
    onDateChange(date.toISOString().split('T')[0]);
  };

  const handleNextDay = () => {
    const date = new Date(selectedDate);
    date.setDate(date.getDate() + 1);
    onDateChange(date.toISOString().split('T')[0]);
  };

  const handleToday = () => {
    onDateChange(new Date().toISOString().split('T')[0]);
  };

  const isToday = selectedDate === new Date().toISOString().split('T')[0];
  const isFutureDate = new Date(selectedDate) > new Date();

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft p-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Icon name="Calendar" size={24} color="var(--color-primary)" />
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground">
              {new Date(selectedDate).toLocaleDateString('en-GB', {
                weekday: 'long',
                day: '2-digit',
                month: 'long',
                year: 'numeric'
              })}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {isToday ? 'Today' : isFutureDate ? 'Future Date' : 'Past Date'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            iconName="ChevronLeft"
            iconPosition="left"
            onClick={handlePreviousDay}
          >
            Previous
          </Button>

          <div className="relative">
            <Button
              variant={isToday ? 'default' : 'outline'}
              iconName="Calendar"
              onClick={() => setShowDatePicker(!showDatePicker)}
            >
              {isToday ? 'Today' : 'Select Date'}
            </Button>

            {showDatePicker && (
              <div className="absolute top-full right-0 mt-2 bg-popover border border-border rounded-lg shadow-soft-lg p-4 z-50">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => {
                    onDateChange(e.target.value);
                    setShowDatePicker(false);
                  }}
                  className="px-3 py-2 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            )}
          </div>

          <Button
            variant="outline"
            iconName="ChevronRight"
            iconPosition="right"
            onClick={handleNextDay}
          >
            Next
          </Button>

          {!isToday && (
            <Button
              variant="outline"
              iconName="CalendarCheck"
              onClick={handleToday}
            >
              Go to Today
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DateNavigator;