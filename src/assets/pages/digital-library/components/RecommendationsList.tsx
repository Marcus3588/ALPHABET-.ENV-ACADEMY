import Icon from '../../../../components/ui/Icon';
import BookCard from './BookCard';
import type { BookRecommendation, Book } from '../types';

interface RecommendationsListProps {
  recommendations: BookRecommendation[];
  onBorrow: (bookId: string) => void;
  onViewDetails: (book: Book) => void;
}

const RecommendationsList = ({ recommendations, onBorrow, onViewDetails }: RecommendationsListProps) => {
  if (recommendations.length === 0) {
    return (
      <div className="text-center py-8">
        <Icon name="Sparkles" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-3" />
        <p className="text-sm text-muted-foreground">
          No recommendations available yet. Borrow more books to get personalized suggestions!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="Sparkles" size={20} color="var(--color-accent)" />
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Recommended For You
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {recommendations.map((recommendation) => (
          <div key={recommendation.id} className="relative">
            <BookCard
              book={recommendation.book}
              onBorrow={onBorrow}
              onViewDetails={onViewDetails}
            />
            <div className="mt-2 flex items-center gap-2 px-3 py-2 bg-accent/10 border border-accent/20 rounded text-xs">
              <Icon name="Info" size={14} color="var(--color-accent)" />
              <span className="text-accent font-medium">{recommendation.reason}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendationsList;