import type { LibraryBook } from '../types';

interface BorrowedBooksCardProps {
  books: LibraryBook[];
  onViewLibrary: () => void;
}

const BorrowedBooksCard = ({ books, onViewLibrary }: BorrowedBooksCardProps) => {
  const getStatusConfig = (status: LibraryBook['status']) => {
    switch (status) {
      case 'borrowed':
        return { bg: 'bg-primary/10', text: 'text-primary', label: 'Borrowed' };
      case 'overdue':
        return { bg: 'bg-error/10', text: 'text-error', label: 'Overdue' };
      default:
        return { bg: 'bg-muted', text: 'text-muted-foreground', label: 'Available' };
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Borrowed Books
        </h3>
        <button
          onClick={onViewLibrary}
          className="text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-200"
        >
          View Library
        </button>
      </div>

      {books.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-4xl mb-3">📚</p>
          <p className="text-sm text-muted-foreground">No books currently borrowed</p>
        </div>
      ) : (
        <div className="space-y-3">
          {books.map((book) => (
            <div
              key={book.id}
              className="flex gap-3 p-3 bg-muted rounded-md hover:bg-muted/80 transition-colors duration-200"
            >
              <img
                src={book.coverImage}
                alt={book.coverImageAlt}
                className="w-16 h-20 object-cover rounded flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-foreground truncate mb-1">
                  {book.title}
                </h4>
                <p className="text-xs text-muted-foreground mb-2">{book.author}</p>
                <div className="flex items-center justify-between">
                  <span
                    className={`px-2 py-0.5 text-xs font-medium rounded ${
                      getStatusConfig(book.status).bg
                    } ${getStatusConfig(book.status).text}`}
                  >
                    {getStatusConfig(book.status).label}
                  </span>
                  {book.dueDate && (
                    <span className="text-xs text-muted-foreground">
                      Due: {new Date(book.dueDate).toLocaleDateString('en-GB')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BorrowedBooksCard;