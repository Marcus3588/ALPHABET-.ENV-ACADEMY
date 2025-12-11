import type { QuickAction } from '../types';
import Icon from '../../../../components/ui/Icon';

interface QuickActionsGridProps {
  actions: QuickAction[];
}

const QuickActionsGrid = ({ actions }: QuickActionsGridProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <h2 className="text-lg font-heading font-semibold text-foreground mb-6">
        Quick Actions
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {actions.map((action) => (
          <a
            key={action.id}
            href={action.route}
            className="group p-4 bg-muted/50 rounded-lg border border-border hover:bg-muted hover:border-primary transition-all duration-200"
          >
            <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200`}>
              <Icon name={action.icon} size={24} color="var(--color-primary-foreground)" />
            </div>
            <h3 className="text-sm font-medium text-foreground mb-1 group-hover:text-primary transition-colors duration-200">
              {action.label}
            </h3>
            <p className="text-xs text-muted-foreground line-clamp-2">
              {action.description}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
};

export default QuickActionsGrid;