export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  coverImage: string;
  coverImageAlt: string;
  genre: string;
  subject: string;
  gradeLevel: string;
  availableCopies: number;
  totalCopies: number;
  description: string;
  readingLevel: string;
  curriculumAligned: boolean;
  teacherRecommended: boolean;
  publicationYear: number;
  publisher: string;
  pages: number;
  language: string;
  format: 'Physical' | 'Digital' | 'Both';
  pdfUrl?: string;
}

export interface BorrowedBook {
  id: string;
  bookId: string;
  book: Book;
  borrowDate: Date;
  dueDate: Date;
  returnDate?: Date;
  status: 'active' | 'overdue' | 'returned';
  renewalCount: number;
  maxRenewals: number;
}

export interface LibraryUser {
  id: string;
  name: string;
  role: 'student' | 'teacher' | 'administrator';
  grade?: string;
  maxBorrowLimit: number;
  currentBorrowCount: number;
  overdueCount: number;
  avatar: string;
  avatarAlt: string;
}

export interface ReadingHistory {
  id: string;
  bookId: string;
  book: Book;
  borrowDate: Date;
  returnDate: Date;
  rating?: number;
  review?: string;
}

export interface BookRecommendation {
  id: string;
  book: Book;
  reason: string;
  matchScore: number;
}

export interface LibraryStats {
  totalBooks: number;
  availableBooks: number;
  borrowedBooks: number;
  overdueBooks: number;
  popularGenres: { genre: string; count: number }[];
  recentAcquisitions: number;
}

export interface SearchFilters {
  query: string;
  genre: string;
  subject: string;
  gradeLevel: string;
  readingLevel: string;
  availability: 'all' | 'available' | 'borrowed';
  format: 'all' | 'physical' | 'digital';
  teacherRecommended: boolean;
}

export interface BookmarkNote {
  id: string;
  bookId: string;
  page: number;
  note: string;
  createdAt: Date;
  highlightedText?: string;
}