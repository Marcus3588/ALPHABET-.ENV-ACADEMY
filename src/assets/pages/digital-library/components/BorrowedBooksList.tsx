import Icon from '../../../../components/ui/Icon';
import Button from '../../../../components/ui/Button';
import type { BorrowedBook } from '../types';

interface BorrowedBooksListProps {
  borrowedBooks: BorrowedBook[];
  onReturn: (borrowId: string) => void;
  onRenew: (borrowId: string) => void;
}

const BorrowedBooksList = ({ borrowedBooks, onReturn, onRenew }: BorrowedBooksListProps) => {
  const getDaysRemaining = (dueDate: Date): number => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getStatusColor = (status: string, daysRemaining: number) => {
    if (status === 'overdue') return 'text-error';
    if (daysRemaining <= 3) return 'text-warning';
    return 'text-success';
  };

  if (borrowedBooks.length === 0) {
    return (
      <div className="text-center py-12">
        <Icon name="BookOpen" size={64} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
        <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
          No Borrowed Books
        </h3>
        <p className="text-sm text-muted-foreground">
          You haven't borrowed any books yet. Browse the catalog to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {borrowedBooks.map((borrowed) => {
        const daysRemaining = getDaysRemaining(borrowed.dueDate);

        return (
          <div
            key={borrowed.id}
            className="bg-card border border-border rounded-lg p-4 hover:shadow-soft-md transition-shadow duration-200"
          >
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-20 h-28 bg-muted rounded overflow-hidden">
                <img
                  src={borrowed.book.coverImage}
                  alt={borrowed.book.coverImageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-base font-heading font-semibold text-foreground mb-1">
                      {borrowed.book.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">{borrowed.book.author}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
                    borrowed.status === 'overdue' ?'bg-error/10 text-error' :'bg-success/10 text-success'
                  }`}>
                    <Icon name={borrowed.status === 'overdue' ? 'AlertCircle' : 'CheckCircle'} size={12} />
                    {borrowed.status === 'overdue' ? 'Overdue' : 'Active'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Borrowed Date</p>
                    <p className="text-sm font-medium text-foreground">
                      {new Date(borrowed.borrowDate).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Due Date</p>
                    <p className={`text-sm font-medium ${getStatusColor(borrowed.status, daysRemaining)}`}>
                      {new Date(borrowed.dueDate).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <Icon 
                    name={borrowed.status === 'overdue' ? 'AlertTriangle' : 'Clock'} 
                    size={16} 
                    color={`var(--color-${borrowed.status === 'overdue' ? 'error' : daysRemaining <= 3 ? 'warning' : 'success'})`}
                  />
                  <span className={`text-sm font-medium ${getStatusColor(borrowed.status, daysRemaining)}`}>
                    {borrowed.status === 'overdue' 
                      ? `${Math.abs(daysRemaining)} days overdue` 
                      : `${daysRemaining} days remaining`}
                  </span>
                  {borrowed.renewalCount > 0 && (
                    <span className="text-xs text-muted-foreground">
                      • Renewed {borrowed.renewalCount}x
                    </span>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    iconName="RotateCcw"
                    iconPosition="left"
                    onClick={() => onRenew(borrowed.id)}
                  >
                    Renew ({borrowed.maxRenewals - borrowed.renewalCount} left)
                  </Button>
                  <Button
                    variant="default"
                    iconName="CheckCircle"
                    iconPosition="left"
                    onClick={() => onReturn(borrowed.id)}
                  >
                    Return Book
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BorrowedBooksList;