import Icon from '../../../../components/ui/Icon';
import type { FinancialOverview } from '../types';

interface FinancialOverviewCardProps {
  overview: FinancialOverview;
}

const FinancialOverviewCard = ({ overview }: FinancialOverviewCardProps) => {
  const formatCurrency = (amount: number) => {
    return `GHS ${amount.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const financialItems = [
    {
      label: 'Total Revenue',
      value: overview.totalRevenue,
      icon: 'DollarSign',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      label: 'Monthly Revenue',
      value: overview.monthlyRevenue,
      icon: 'TrendingUp',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    },
    {
      label: 'Pending Payments',
      value: overview.pendingPayments,
      icon: 'Clock',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      label: 'Net Balance',
      value: overview.netBalance,
      icon: 'Wallet',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-heading font-semibold text-foreground">
          Financial Overview
        </h2>
        <div className="flex items-center gap-2 text-sm">
          <Icon name="TrendingUp" size={16} color="var(--color-success)" />
          <span className="text-success font-medium">+{overview.revenueGrowth}%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {financialItems.map((item) => (
          <div
            key={item.label}
            className={`p-4 rounded-lg ${item.bgColor} border border-border`}
          >
            <div className="flex items-center justify-between mb-2">
              <Icon name={item.icon} size={20} color={`var(--color-${item.color.replace('text-', '')})`} />
              <span className={`text-xs font-medium ${item.color}`}>
                {item.label}
              </span>
            </div>
            <p className="text-xl font-heading font-bold text-foreground">
              {formatCurrency(item.value)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Total Expenses:</span>
          <span className="text-foreground font-medium">
            {formatCurrency(overview.expenses)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default FinancialOverviewCard;