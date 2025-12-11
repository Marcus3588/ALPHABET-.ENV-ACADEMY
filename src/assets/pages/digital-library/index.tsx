import { useState } from 'react';
import Header from '../../../components/ui/Header';
import Sidebar from '../../../components/ui/Sidebar';
import Icon from '../../../components/ui/Icon';
import Button from '../../../components/ui/Button';
import SearchBar from './components/SearchBar';
import BookCard from './components/BookCard';
import BorrowedBooksList from './components/BorrowedBooksList';
import BookDetailModel from './components/BookDetailModel';
import LibraryStat from './components/LibraryStat';
import RecommendationsList from './components/RecommendationsList';
import type {
  Book,
  BorrowedBook,
  LibraryUser,
  SearchFilters,
  LibraryStats as LibraryStatsType,
  BookRecommendation
} from './types';

const DigitalLibrary = () => {
  // Precompute timestamps at component initialization
  const now = new Date('2024-01-15T14:00:00Z');
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const tenDaysAgo = new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000);
  const fourDaysFromNow = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000);

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activeView, setActiveView] = useState<'catalog' | 'borrowed' | 'recommendations'>('catalog');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    query: '',
    genre: 'all',
    subject: 'all',
    gradeLevel: 'all',
    readingLevel: 'all',
    availability: 'all',
    format: 'all',
    teacherRecommended: false
  });

  const currentUser: LibraryUser = {
    id: "user-001",
    name: "Kwame Mensah",
    role: "student",
    grade: "JHS 2",
    maxBorrowLimit: 5,
    currentBorrowCount: 2,
    overdueCount: 0,
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1bf1d7b28-1763296068649.png",
    avatarAlt: "Young male student in school uniform smiling at camera"
  };

  const mockBooks: Book[] = [
  {
    id: "book-001",
    title: "Things Fall Apart",
    author: "Chinua Achebe",
    isbn: "978-0385474542",
    coverImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1531f0ae8-1764692280320.png",
    coverImageAlt: "Classic African literature book cover with traditional patterns in earth tones",
    genre: "fiction",
    subject: "literature",
    gradeLevel: "shs-1-3",
    availableCopies: 3,
    totalCopies: 5,
    description: "A masterpiece of African literature that chronicles the life of Okonkwo, a leader and local wrestling champion in Umuofia, one of a fictional group of villages in Nigeria. The novel depicts the effects of British colonialism on traditional Igbo society during the late nineteenth century.",
    readingLevel: "advanced",
    curriculumAligned: true,
    teacherRecommended: true,
    publicationYear: 1958,
    publisher: "Heinemann",
    pages: 209,
    language: "English",
    format: "Both",
    pdfUrl: "/library/things-fall-apart.pdf"
  },
  {
    id: "book-002",
    title: "The Beautiful Ones Are Not Yet Born",
    author: "Ayi Kwei Armah",
    isbn: "978-0435905262",
    coverImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1043bdd97-1765042220255.png",
    coverImageAlt: "Modern African novel cover with abstract design in blue and gold colors",
    genre: "fiction",
    subject: "literature",
    gradeLevel: "shs-1-3",
    availableCopies: 2,
    totalCopies: 4,
    description: "Set in Ghana during the Nkrumah era, this novel follows an unnamed railway worker who struggles to maintain his integrity in a society rife with corruption. A powerful exploration of post-independence disillusionment in West Africa.",
    readingLevel: "advanced",
    curriculumAligned: true,
    teacherRecommended: true,
    publicationYear: 1968,
    publisher: "Heinemann",
    pages: 215,
    language: "English",
    format: "Physical"
  },
  {
    id: "book-003",
    title: "Mathematics for Junior High School Book 2",
    author: "Ghana Education Service",
    isbn: "978-9988123456",
    coverImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1c834a8aa-1764658746714.png",
    coverImageAlt: "Educational mathematics textbook cover with geometric shapes and numbers",
    genre: "non-fiction",
    subject: "mathematics",
    gradeLevel: "jhs-1-3",
    availableCopies: 8,
    totalCopies: 15,
    description: "Comprehensive mathematics textbook aligned with the Ghana Education Service curriculum for JHS 2 students. Covers algebra, geometry, statistics, and problem-solving techniques with practical examples relevant to Ghanaian contexts.",
    readingLevel: "intermediate",
    curriculumAligned: true,
    teacherRecommended: true,
    publicationYear: 2020,
    publisher: "Ghana Publishing Corporation",
    pages: 256,
    language: "English",
    format: "Both",
    pdfUrl: "/library/math-jhs2.pdf"
  },
  {
    id: "book-004",
    title: "Our History: Ghana Through the Ages",
    author: "Dr. Kwadwo Osei-Tutu",
    isbn: "978-9988234567",
    coverImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1a1a2d877-1764663757061.png",
    coverImageAlt: "History textbook cover featuring Ghanaian historical landmarks and cultural symbols",
    genre: "non-fiction",
    subject: "social-studies",
    gradeLevel: "jhs-1-3",
    availableCopies: 5,
    totalCopies: 10,
    description: "An engaging exploration of Ghana's rich history from ancient kingdoms through colonial period to modern independence. Includes detailed accounts of the Ashanti Empire, Gold Coast era, and the leadership of Kwame Nkrumah.",
    readingLevel: "intermediate",
    curriculumAligned: true,
    teacherRecommended: true,
    publicationYear: 2019,
    publisher: "Accra Academic Press",
    pages: 312,
    language: "English",
    format: "Physical"
  },
  {
    id: "book-005",
    title: "Science Experiments for Young Learners",
    author: "Prof. Ama Darko",
    isbn: "978-9988345678",
    coverImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1a001a3ec-1765300624260.png",
    coverImageAlt: "Colorful science book cover with laboratory equipment and experiment illustrations",
    genre: "non-fiction",
    subject: "science",
    gradeLevel: "primary-4-6",
    availableCopies: 6,
    totalCopies: 12,
    description: "Hands-on science experiments designed for primary school students using materials commonly available in Ghanaian homes and schools. Covers basic physics, chemistry, and biology concepts through practical demonstrations.",
    readingLevel: "beginner",
    curriculumAligned: true,
    teacherRecommended: true,
    publicationYear: 2021,
    publisher: "Kumasi Educational Publishers",
    pages: 180,
    language: "English",
    format: "Both",
    pdfUrl: "/library/science-experiments.pdf"
  },
  {
    id: "book-006",
    title: "Anansi Stories: Traditional Tales from Ghana",
    author: "Compiled by Nana Yaa Asantewaa",
    isbn: "978-9988456789",
    coverImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1af0f1931-1764692282443.png",
    coverImageAlt: "Children's book cover with colorful illustration of Anansi the spider character",
    genre: "fiction",
    subject: "literature",
    gradeLevel: "primary-1-3",
    availableCopies: 10,
    totalCopies: 15,
    description: "A collection of traditional Anansi folktales that have been passed down through generations in Ghana. These stories teach valuable lessons about wisdom, cleverness, and community values through the adventures of the trickster spider.",
    readingLevel: "beginner",
    curriculumAligned: true,
    teacherRecommended: true,
    publicationYear: 2020,
    publisher: "Ghana Folklore Press",
    pages: 128,
    language: "English",
    format: "Both",
    pdfUrl: "/library/anansi-stories.pdf"
  },
  {
    id: "book-007",
    title: "English Grammar and Composition",
    author: "Samuel Owusu",
    isbn: "978-9988567890",
    coverImage: "https://img.rocket.new/generatedImages/rocket_gen_img_15c4d91df-1764663757427.png",
    coverImageAlt: "English language textbook cover with pen and paper imagery",
    genre: "non-fiction",
    subject: "english",
    gradeLevel: "jhs-1-3",
    availableCopies: 0,
    totalCopies: 8,
    description: "Comprehensive English language textbook covering grammar rules, sentence construction, essay writing, and comprehension skills. Includes exercises and examples relevant to Ghanaian students preparing for BECE examinations.",
    readingLevel: "intermediate",
    curriculumAligned: true,
    teacherRecommended: true,
    publicationYear: 2021,
    publisher: "Accra Language Institute",
    pages: 288,
    language: "English",
    format: "Physical"
  },
  {
    id: "book-008",
    title: "Introduction to Computer Science",
    author: "Dr. Kofi Mensah",
    isbn: "978-9988678901",
    coverImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1e8615db9-1764859043354.png",
    coverImageAlt: "Technology textbook cover with computer and coding imagery in modern design",
    genre: "non-fiction",
    subject: "science",
    gradeLevel: "shs-1-3",
    availableCopies: 4,
    totalCopies: 6,
    description: "Introduction to fundamental computer science concepts including programming basics, algorithms, data structures, and digital literacy. Designed for senior high school students with practical examples using Python programming language.",
    readingLevel: "advanced",
    curriculumAligned: true,
    teacherRecommended: false,
    publicationYear: 2022,
    publisher: "Tech Education Ghana",
    pages: 340,
    language: "English",
    format: "Both",
    pdfUrl: "/library/intro-computer-science.pdf"
  }];


  const mockBorrowedBooks: BorrowedBook[] = [
  {
    id: "borrow-001",
    bookId: "book-001",
    book: mockBooks[0],
    borrowDate: sevenDaysAgo,
    dueDate: sevenDaysFromNow,
    status: "active",
    renewalCount: 0,
    maxRenewals: 2
  },
  {
    id: "borrow-002",
    bookId: "book-003",
    book: mockBooks[2],
    borrowDate: tenDaysAgo,
    dueDate: fourDaysFromNow,
    status: "active",
    renewalCount: 1,
    maxRenewals: 2
  }];


  const mockRecommendations: BookRecommendation[] = [
  {
    id: "rec-001",
    book: mockBooks[1],
    reason: "Based on your interest in African literature",
    matchScore: 95
  },
  {
    id: "rec-002",
    book: mockBooks[5],
    reason: "Popular among students in your grade",
    matchScore: 88
  },
  {
    id: "rec-003",
    book: mockBooks[7],
    reason: "Recommended for your academic subjects",
    matchScore: 82
  }];


  const libraryStats: LibraryStatsType = {
    totalBooks: 1247,
    availableBooks: 892,
    borrowedBooks: 355,
    overdueBooks: 23,
    popularGenres: [
    { genre: "Fiction", count: 425 },
    { genre: "Science", count: 312 },
    { genre: "History", count: 198 }],

    recentAcquisitions: 45
  };

  const computeFilteredBooks = () => {
    let filtered = [...mockBooks];

    if (searchFilters.query) {
      const query = searchFilters.query.toLowerCase();
      filtered = filtered.filter((book) =>
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.isbn.toLowerCase().includes(query) ||
      book.subject.toLowerCase().includes(query)
      );
    }

    if (searchFilters.genre !== 'all') {
      filtered = filtered.filter((book) => book.genre === searchFilters.genre);
    }

    if (searchFilters.subject !== 'all') {
      filtered = filtered.filter((book) => book.subject === searchFilters.subject);
    }

    if (searchFilters.gradeLevel !== 'all') {
      filtered = filtered.filter((book) => book.gradeLevel === searchFilters.gradeLevel);
    }

    if (searchFilters.readingLevel !== 'all') {
      filtered = filtered.filter((book) => book.readingLevel === searchFilters.readingLevel);
    }

    if (searchFilters.availability === 'available') {
      filtered = filtered.filter((book) => book.availableCopies > 0);
    } else if (searchFilters.availability === 'borrowed') {
      filtered = filtered.filter((book) => book.availableCopies === 0);
    }

    if (searchFilters.format !== 'all') {
      filtered = filtered.filter((book) =>
      book.format.toLowerCase() === searchFilters.format ||
      book.format === 'Both'
      );
    }

    if (searchFilters.teacherRecommended) {
      filtered = filtered.filter((book) => book.teacherRecommended);
    }

    return filtered;
  };

  const filteredBooks = computeFilteredBooks();

  const handleBorrow = (bookId: string) => {
    console.log('Borrowing book:', bookId);
    alert('Book borrowed successfully! You can collect it from the library desk.');
  };

  const handleReturn = (borrowId: string) => {
    console.log('Returning book:', borrowId);
    alert('Book return processed successfully!');
  };

  const handleRenew = (borrowId: string) => {
    console.log('Renewing book:', borrowId);
    alert('Book renewed successfully! New due date has been set.');
  };

  const handleViewDetails = (book: Book) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const handleReadDigital = (bookId: string) => {
    console.log('Opening digital reader for book:', bookId);
    alert('Digital reader will open in a new window.');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        userRole={currentUser.role}
        userName={currentUser.name}
      />


      <div className="flex pt-60">
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          userRole={currentUser.role}
          onCollapse={setIsSidebarCollapsed}
        />


        <main className={`flex-1 transition-all duration-300 ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'}`}>
          <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h1 className="text-3xl font-heading font-bold text-foreground">Digital Library</h1>
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-card border border-border rounded-md">
                    <Icon name="User" size={16} color="var(--color-muted-foreground)" />
                    <span className="text-sm text-muted-foreground">
                      {currentUser.currentBorrowCount}/{currentUser.maxBorrowLimit} borrowed
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    iconName="Scan"
                    iconPosition="left"
                  >
                    Scan Barcode
                  </Button>
                </div>
              </div>
              <p className="text-muted-foreground">
                Browse our collection of {libraryStats.totalBooks.toLocaleString()} books and educational resources
              </p>
            </div>

            <LibraryStat stats={libraryStats} />

            <div className="mt-6 mb-6">
              <div className="flex gap-2 border-b border-border">
                <button
                  onClick={() => setActiveView('catalog')}
                  className={`px-4 py-3 font-medium transition-colors duration-200 border-b-2 ${
                  activeView === 'catalog' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`
                  }>

                  <Icon name="BookOpen" size={18} className="inline mr-2" />
                  Book Catalog
                </button>
                <button
                  onClick={() => setActiveView('borrowed')}
                  className={`px-4 py-3 font-medium transition-colors duration-200 border-b-2 ${
                  activeView === 'borrowed' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`
                  }>

                  <Icon name="Clock" size={18} className="inline mr-2" />
                  My Borrowed Books ({mockBorrowedBooks.length})
                </button>
                <button
                  onClick={() => setActiveView('recommendations')}
                  className={`px-4 py-3 font-medium transition-colors duration-200 border-b-2 ${
                  activeView === 'recommendations' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`
                  }>

                  <Icon name="Sparkles" size={18} className="inline mr-2" />
                  Recommendations
                </button>
              </div>
            </div>

            {activeView === 'catalog' &&
            <div className="space-y-6">
                <SearchBar
                  filters={searchFilters}
                  onFiltersChange={setSearchFilters}
                  onSearch={() => {}}
                />


                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Showing {filteredBooks.length} {filteredBooks.length === 1 ? 'book' : 'books'}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Sort by:</span>
                    <select className="px-3 py-1.5 bg-card border border-border rounded text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                      <option value="title">Title</option>
                      <option value="author">Author</option>
                      <option value="recent">Recently Added</option>
                      <option value="popular">Most Popular</option>
                    </select>
                  </div>
                </div>

                {filteredBooks.length === 0 ?
              <div className="text-center py-12">
                    <Icon name="Search" size={64} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
                    <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                      No Books Found
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Try adjusting your search filters or browse all available books
                    </p>
                    <Button
                  variant="outline"
                  iconName="RotateCcw"
                  iconPosition="left"
                  onClick={() => setSearchFilters({
                    query: '',
                    genre: 'all',
                    subject: 'all',
                    gradeLevel: 'all',
                    readingLevel: 'all',
                    availability: 'all',
                    format: 'all',
                    teacherRecommended: false
                  })}>

                      Reset Filters
                    </Button>
                  </div> :

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredBooks.map((book) =>
                <BookCard
                  key={book.id}
                  book={book}
                  onBorrow={handleBorrow}
                  onViewDetails={handleViewDetails} />

                )}
                  </div>
              }
              </div>
            }

            {activeView === 'borrowed' &&
            <div className="space-y-6">
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-heading font-semibold text-foreground">
                      Currently Borrowed
                    </h3>
                    <span className="text-sm text-muted-foreground">
                      {currentUser.currentBorrowCount} of {currentUser.maxBorrowLimit} books
                    </span>
                  </div>
                  <BorrowedBooksList
                  borrowedBooks={mockBorrowedBooks}
                  onReturn={handleReturn}
                  onRenew={handleRenew} />

                </div>
              </div>
            }

            {activeView === 'recommendations' &&
            <div className="space-y-6">
                <RecommendationsList
                recommendations={mockRecommendations}
                onBorrow={handleBorrow}
                onViewDetails={handleViewDetails} />

              </div>
            }
          </div>
        </main>
      </div>

      <BookDetailModel
        book={selectedBook}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onBorrow={handleBorrow}
        onReadDigital={handleReadDigital}
      />

    </div>
  );
};

export default DigitalLibrary;