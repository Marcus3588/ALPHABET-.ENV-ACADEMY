import Icon from '../../../../components/ui/Icon';
import type { LibraryStats as LibraryStatsType } from '../types';

interface LibraryStatsProps {
  stats: LibraryStatsType;
}

const LibraryStats = ({ stats }: LibraryStatsProps) => {
  const statCards = [
    {
      label: 'Total Books',
      value: stats.totalBooks,
      icon: 'BookOpen',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Available',
      value: stats.availableBooks,
      icon: 'CheckCircle',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      label: 'Borrowed',
      value: stats.borrowedBooks,
      icon: 'Users',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    },
    {
      label: 'Overdue',
      value: stats.overdueBooks,
      icon: 'AlertCircle',
      color: 'text-error',
      bgColor: 'bg-error/10'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((stat, index) => (
        <div
          key={index}
          className="bg-card border border-border rounded-lg p-4 hover:shadow-soft-md transition-shadow duration-200"
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`p-2 rounded ${stat.bgColor}`}>
              <Icon name={stat.icon} size={20} color={`var(--color-${stat.color.replace('text-', '')})`} />
            </div>
          </div>
          <p className="text-2xl font-heading font-bold text-foreground mb-1">
            {stat.value.toLocaleString()}
          </p>
          <p className="text-sm text-muted-foreground">{stat.label}</p>
        </div>
      ))}
    </div>
  );
};

export default LibraryStats;