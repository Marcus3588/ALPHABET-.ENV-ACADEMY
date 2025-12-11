import { useState } from 'react';
import Icon from '../../../../components/ui/Icon';
import Button from '../../../../components/ui/Button';
import type { Book } from '../types';

interface BookCardProps {
  book: Book;
  onBorrow: (bookId: string) => void;
  onViewDetails: (book: Book) => void;
  isCompact?: boolean;
}

const BookCard = ({ book, onBorrow, onViewDetails, isCompact = false }: BookCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const isAvailable = book.availableCopies > 0;

  if (isCompact) {
    return (
      <div className="flex gap-3 p-3 bg-card border border-border rounded-md hover:shadow-soft-md transition-shadow duration-200">
        <div className="flex-shrink-0 w-16 h-20 bg-muted rounded overflow-hidden">
          <img
            src={book.coverImage}
            alt={book.coverImageAlt}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-heading font-semibold text-foreground truncate mb-1">
            {book.title}
          </h4>
          <p className="text-xs text-muted-foreground truncate mb-1">{book.author}</p>
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${
              isAvailable ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
            }`}>
              <Icon name={isAvailable ? 'CheckCircle' : 'XCircle'} size={12} />
              {isAvailable ? 'Available' : 'Borrowed'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-soft-lg transition-all duration-200 group">
      <div className="relative aspect-[3/4] bg-muted overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Icon name="BookOpen" size={48} color="var(--color-muted-foreground)" />
          </div>
        )}
        <img
          src={book.coverImage}
          alt={book.coverImageAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onLoad={() => setImageLoaded(true)}
        />
        {book.teacherRecommended && (
          <div className="absolute top-2 right-2 bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-medium flex items-center gap-1">
            <Icon name="Star" size={12} />
            <span>Recommended</span>
          </div>
        )}
        {book.format === 'Digital' || book.format === 'Both' ? (
          <div className="absolute top-2 left-2 bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs font-medium flex items-center gap-1">
            <Icon name="Monitor" size={12} />
            <span>Digital</span>
          </div>
        ) : null}
      </div>

      <div className="p-4">
        <div className="mb-2">
          <h3 className="text-base font-heading font-semibold text-foreground line-clamp-2 mb-1">
            {book.title}
          </h3>
          <p className="text-sm text-muted-foreground truncate">{book.author}</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-muted rounded text-xs text-muted-foreground">
            <Icon name="Tag" size={12} />
            {book.genre}
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-muted rounded text-xs text-muted-foreground">
            <Icon name="GraduationCap" size={12} />
            {book.gradeLevel}
          </span>
        </div>

        <div className="flex items-center justify-between mb-3">
          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
            isAvailable ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
          }`}>
            <Icon name={isAvailable ? 'CheckCircle' : 'XCircle'} size={14} />
            {isAvailable ? `${book.availableCopies} Available` : 'All Borrowed'}
          </span>
          <span className="text-xs text-muted-foreground">
            {book.totalCopies} {book.totalCopies === 1 ? 'copy' : 'copies'}
          </span>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            iconName="Eye"
            iconPosition="left"
            onClick={() => onViewDetails(book)}
          >
            Details
          </Button>
          <Button
            variant={isAvailable ? 'default' : 'outline'}
            iconName={isAvailable ? 'BookOpen' : 'Clock'}
            iconPosition="left"
            onClick={() => onBorrow(book.id)}
          >
            {isAvailable ? 'Borrow' : 'Reserved'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;