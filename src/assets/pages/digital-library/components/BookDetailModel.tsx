 import { useState } from 'react';
import Icon from '../../../../components/ui/Icon';
import Button from '../../../../components/ui/Button';
import type { Book } from '../types';

interface BookDetailsModalProps {
  book: Book | null;
  isOpen: boolean;
  onClose: () => void;
  onBorrow: (bookId: string) => void;
  onReadDigital?: (bookId: string) => void;
}

const BookDetailsModal = ({ book, isOpen, onClose, onBorrow, onReadDigital }: BookDetailsModalProps) => {
  const [activeTab, setActiveTab] = useState<'details' | 'description'>('details');

  if (!isOpen || !book) return null;

  const isAvailable = book.availableCopies > 0;
  const hasDigitalVersion = book.format === 'Digital' || book.format === 'Both';

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/50">
      <div className="bg-card rounded-lg shadow-soft-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-xl font-heading font-semibold text-foreground">Book Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-md transition-colors duration-200"
            aria-label="Close modal"
          >
            <Icon name="X" size={20} color="var(--color-foreground)" />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="p-6">
            <div className="flex flex-col lg:flex-row gap-6 mb-6">
              <div className="flex-shrink-0 w-full lg:w-64">
                <div className="aspect-[3/4] bg-muted rounded-lg overflow-hidden">
                  <img
                    src={book.coverImage}
                    alt={book.coverImageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                {book.teacherRecommended && (
                  <div className="mt-3 flex items-center gap-2 px-3 py-2 bg-accent/10 border border-accent/20 rounded text-accent">
                    <Icon name="Star" size={16} />
                    <span className="text-sm font-medium">Teacher Recommended</span>
                  </div>
                )}
              </div>

              <div className="flex-1">
                <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
                  {book.title}
                </h3>
                <p className="text-lg text-muted-foreground mb-4">{book.author}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-muted rounded text-sm">
                    <Icon name="Tag" size={14} />
                    {book.genre}
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-muted rounded text-sm">
                    <Icon name="BookOpen" size={14} />
                    {book.subject}
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-muted rounded text-sm">
                    <Icon name="GraduationCap" size={14} />
                    {book.gradeLevel}
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-muted rounded text-sm">
                    <Icon name="TrendingUp" size={14} />
                    {book.readingLevel}
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <span className={`inline-flex items-center gap-2 px-4 py-2 rounded font-medium ${
                    isAvailable ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
                  }`}>
                    <Icon name={isAvailable ? 'CheckCircle' : 'XCircle'} size={18} />
                    {isAvailable ? `${book.availableCopies} Available` : 'All Borrowed'}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {book.totalCopies} total {book.totalCopies === 1 ? 'copy' : 'copies'}
                  </span>
                </div>

                <div className="flex gap-3 mb-6">
                  <Button
                    variant={isAvailable ? 'default' : 'outline'}
                    iconName={isAvailable ? 'BookOpen' : 'Clock'}
                    iconPosition="left"
                    onClick={() => {
                      onBorrow(book.id);
                      onClose();
                    }}
                  >
                    {isAvailable ? 'Borrow Book' : 'Reserve Book'}
                  </Button>
                  {hasDigitalVersion && onReadDigital && (
                    <Button
                      variant="outline"
                      iconName="Monitor"
                      iconPosition="left"
                      onClick={() => {
                        onReadDigital(book.id);
                        onClose();
                      }}
                    >
                      Read Digital Version
                    </Button>
                  )}
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex gap-4 mb-4">
                    <button
                      onClick={() => setActiveTab('details')}
                      className={`pb-2 border-b-2 transition-colors duration-200 ${
                        activeTab === 'details' ?'border-primary text-primary font-medium' :'border-transparent text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      Details
                    </button>
                    <button
                      onClick={() => setActiveTab('description')}
                      className={`pb-2 border-b-2 transition-colors duration-200 ${
                        activeTab === 'description' ?'border-primary text-primary font-medium' :'border-transparent text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      Description
                    </button>
                  </div>

                  {activeTab === 'details' ? (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">ISBN</p>
                        <p className="text-sm font-medium text-foreground">{book.isbn}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Publisher</p>
                        <p className="text-sm font-medium text-foreground">{book.publisher}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Publication Year</p>
                        <p className="text-sm font-medium text-foreground">{book.publicationYear}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Pages</p>
                        <p className="text-sm font-medium text-foreground">{book.pages}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Language</p>
                        <p className="text-sm font-medium text-foreground">{book.language}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Format</p>
                        <p className="text-sm font-medium text-foreground">{book.format}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Curriculum Aligned</p>
                        <p className="text-sm font-medium text-foreground">
                          {book.curriculumAligned ? 'Yes' : 'No'}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <p className="text-sm text-foreground leading-relaxed">{book.description}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailsModal;