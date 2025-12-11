import Icon from '../../../../components/ui/Icon';
import Button from '../../../../components/ui/Button';
import type { PendingApproval } from '../types';

interface PendingApprovalsCardProps {
  approvals: PendingApproval[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

const PendingApprovalsCard = ({ approvals, onApprove, onReject }: PendingApprovalsCardProps) => {
  const getPriorityColor = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high':
        return 'text-error';
      case 'medium':
        return 'text-warning';
      default:
        return 'text-muted-foreground';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'enrollment':
        return 'UserPlus';
      case 'leave':
        return 'Calendar';
      case 'fee_waiver':
        return 'DollarSign';
      case 'grade_change':
        return 'Edit';
      default:
        return 'FileText';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
            <Icon name="Clock" size={20} color="var(--color-warning)" />
          </div>
          <div>
            <h2 className="text-lg font-heading font-semibold text-foreground">
              Pending Approvals
            </h2>
            <p className="text-xs text-muted-foreground">
              {approvals.length} items require attention
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {approvals.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Icon name="CheckCircle" size={32} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm">No pending approvals</p>
          </div>
        ) : (
          approvals.map((approval) => (
            <div
              key={approval.id}
              className="p-4 bg-muted/50 rounded-lg border border-border hover:bg-muted transition-colors duration-200"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3 flex-1">
                  <Icon
                    name={getTypeIcon(approval.type)}
                    size={20}
                    color="var(--color-primary)"
                  />
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-foreground mb-1">
                      {approval.studentName}
                    </h3>
                    <p className="text-xs text-muted-foreground mb-2">
                      {approval.description}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>By: {approval.requestedBy}</span>
                      <span>•</span>
                      <span>
                        {new Date(approval.requestDate).toLocaleDateString('en-GB', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric'
                        })}
                      </span>
                    </div>
                  </div>
                </div>
                <span className={`text-xs font-medium ${getPriorityColor(approval.priority)} uppercase`}>
                  {approval.priority}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="default"
                  iconName="Check"
                  iconPosition="left"
                  onClick={() => onApprove(approval.id)}
                >
                  Approve
                </Button>
                <Button
                  variant="outline"
                  iconName="X"
                  iconPosition="left"
                  onClick={() => onReject(approval.id)}
                >
                  Reject
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PendingApprovalsCard;