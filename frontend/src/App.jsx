import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import TopNavbar from './components/TopNavbar';
import DashboardHome from './components/DashboardHome';
import BookFilterBar from './components/BookFilterBar';
import BookCard from './components/BookCard';
import BookDetailsModal from './components/BookDetailsModal';
import ContactSellerModal from './components/ContactSellerModal';
import SellBookModal from './components/SellBookModal';
import SellView from './components/SellView';
import OrdersView from './components/OrdersView';
import MessagesView from './components/MessagesView';
import NotesView from './components/NotesView';
import WishlistView from './components/WishlistView';
import ProfileView from './components/ProfileView';
import CartDrawer from './components/CartDrawer';
import WishlistModal from './components/WishlistModal';
import CommunityView from './components/CommunityView';
import Footer from './components/Footer';
import { 
  INITIAL_STUDENT_ITEMS, 
  INITIAL_USER_ORDERS, 
  INITIAL_USER_LISTINGS, 
  INITIAL_PEER_MESSAGES, 
  INITIAL_NOTIFICATIONS 
} from './data/booksData';
import { 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';

export default function App() {
  // Navigation & Layout State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Core Data State
  const [books, setBooks] = useState(INITIAL_STUDENT_ITEMS);
  const [orders, setOrders] = useState(INITIAL_USER_ORDERS);
  const [userListings, setUserListings] = useState(INITIAL_USER_LISTINGS);
  const [conversations, setConversations] = useState(INITIAL_PEER_MESSAGES);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [activePeerForChat, setActivePeerForChat] = useState('');

  // Modals & Drawers State
  const [cart, setCart] = useState([
    { ...INITIAL_STUDENT_ITEMS[0], quantity: 1 }
  ]);
  const [wishlist, setWishlist] = useState([
    INITIAL_STUDENT_ITEMS[1],
    INITIAL_STUDENT_ITEMS[3]
  ]);
  const [selectedBookForModal, setSelectedBookForModal] = useState(null);
  const [contactSellerBook, setContactSellerBook] = useState(null);
  const [isSellModalOpen, setIsSellModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLanguage, setSelectedLanguage] = useState('All Languages');
  const [selectedAudience, setSelectedAudience] = useState('All Readers');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedSemester, setSelectedSemester] = useState('all');
  const [selectedCondition, setSelectedCondition] = useState('all');
  const [selectedListingType, setSelectedListingType] = useState('all');
  const [maxPrice, setMaxPrice] = useState(1500);
  const [sortBy, setSortBy] = useState('featured');

  const showToast = (text, type = 'success') => {
    setToast({ text, type });
    setTimeout(() => {
      setToast(null);
    }, 2800);
  };

  // Tab switching with automated presets
  const handleSelectTab = (tabId) => {
    // Set tab and reset specific conflicting filters
    if (tabId === 'share') {
      setSelectedListingType('Share / Borrow');
      setSelectedCategory('all');
    } else if (tabId === 'donate') {
      setSelectedListingType('Free Donation');
      setSelectedCategory('all');
    } else if (tabId === 'buy') {
      setSelectedListingType('all');
      setSelectedCategory('all');
    } else if (tabId === 'materials') {
      setSelectedCategory('all');
      setSelectedListingType('all');
    }

    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart operations
  const handleAddToCart = (book) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === book.id);
      if (existing) {
        return prev.map((item) =>
          item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...book, quantity: 1 }];
    });
    showToast(`"${book.title}" added to your request bag!`);
  };

  const handleUpdateQuantity = (bookId, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== bookId));
      showToast('Item removed from request', 'info');
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === bookId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveFromCart = (bookId) => {
    setCart((prev) => prev.filter((item) => item.id !== bookId));
    showToast('Item removed from request bag', 'info');
  };

  const handleClearCart = () => {
    // Add new order record automatically
    if (cart.length > 0) {
      const firstItem = cart[0];
      const newOrder = {
        id: `ORD-IN-2026-${Math.floor(100 + Math.random() * 900)}`,
        bookTitle: firstItem.title,
        author: firstItem.author,
        type: firstItem.price === 0 ? 'Free Senior Donation' : firstItem.listingType === 'Share / Borrow' ? '14-Day Borrow' : 'Purchase Request',
        amount: firstItem.price,
        sellerName: firstItem.seller.name,
        sellerContact: '+91 98XXX-XXXXX',
        status: 'Meetup Scheduled',
        statusColor: 'bg-neo-yellow text-black',
        requestedOn: 'Just now',
        meetupLocation: firstItem.pickupLocation || 'Campus Central Library Steps',
        meetupTime: 'Today at 4:30 PM',
        notes: 'Handover requested. Please inspect material in person.'
      };
      setOrders(prev => [newOrder, ...prev]);
    }
    setCart([]);
  };

  // Wishlist operations
  const handleToggleWishlist = (book) => {
    const isSaved = wishlist.some((item) => item.id === book.id);
    if (isSaved) {
      setWishlist((prev) => prev.filter((item) => item.id !== book.id));
      showToast(`Removed from saved materials`, 'info');
    } else {
      setWishlist((prev) => [...prev, book]);
      showToast(`Saved to your exam wishlist!`);
    }
  };

  const handleAddAllWishlistToCart = () => {
    wishlist.forEach((book) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.id === book.id);
        if (existing) return prev;
        return [...prev, { ...book, quantity: 1 }];
      });
    });
    showToast('All saved materials moved to request bag!');
  };

  // Add new book from Sell modal or SellView
  const handleAddNewBook = (newBook) => {
    setBooks((prev) => [newBook, ...prev]);
    setUserListings((prev) => [
      {
        id: `LIST-MY-${Date.now()}`,
        title: newBook.title,
        author: newBook.author,
        category: newBook.category,
        categoryName: newBook.categoryName,
        language: newBook.language,
        department: newBook.department,
        semester: newBook.semester,
        price: newBook.price,
        type: newBook.listingType,
        condition: newBook.condition,
        status: 'Active',
        views: 1,
        enquiries: 0
      },
      ...prev
    ]);
    showToast(`🎉 "${newBook.title}" is now published on BookMyBook!`);
  };

  // Toggle user listing status (Active <-> Reserved)
  const handleToggleListingStatus = (listingId) => {
    setUserListings(prev => prev.map(item => {
      if (item.id === listingId) {
        const newStatus = item.status === 'Active' ? 'Reserved' : 'Active';
        showToast(`Listing status updated to: ${newStatus}`);
        return { ...item, status: newStatus };
      }
      return item;
    }));
  };

  // Delete listing from profile
  const handleDeleteListing = (listingId) => {
    setUserListings(prev => prev.filter(l => l.id !== listingId));
    showToast('Listing removed from your inventory', 'info');
  };

  // Mark order as completed
  const handleCompleteOrder = (orderId) => {
    setOrders(prev => prev.map(o => o.id === orderId ? {
      ...o,
      status: 'Completed',
      statusColor: 'bg-white text-zinc-800'
    } : o));
    showToast('Handover confirmed! Book marked as received.');
  };

  // Send message to peer
  const handleSendMessage = (convId, text) => {
    setConversations(prev => prev.map(c => {
      if (c.id === convId) {
        return {
          ...c,
          lastMessage: text,
          lastTime: 'Just now',
          messages: [
            ...c.messages,
            {
              id: `msg-${Date.now()}`,
              sender: 'user',
              text: text,
              time: 'Just now'
            }
          ]
        };
      }
      return c;
    }));
    showToast('Message sent to reader peer!');
  };

  // Open chat from Contact Seller Modal
  const handleSendEnquiryFromModal = (book, text) => {
    const existing = conversations.find(c => c.peerName === book.seller.name);
    if (existing) {
      handleSendMessage(existing.id, text);
    } else {
      const newConv = {
        id: `conv-${Date.now()}`,
        peerName: book.seller.name,
        peerRole: `${book.seller.college || 'Community Reader'} • ${book.seller.city || 'Verified'}`,
        peerAvatar: book.seller.name.split(' ').map(n => n[0]).join(''),
        bookTitle: book.title,
        lastMessage: text,
        lastTime: 'Just now',
        unread: false,
        messages: [
          {
            id: `msg-init-${Date.now()}`,
            sender: 'user',
            text: text,
            time: 'Just now'
          }
        ]
      };
      setConversations(prev => [newConv, ...prev]);
    }
    showToast(`Enquiry dispatched to ${book.seller.name}`);
  };

  const handleOpenMessagesWithPeer = (peerName) => {
    setActivePeerForChat(peerName);
    setActiveTab('messages');
  };

  const handleMarkNotificationAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    showToast('All notifications marked as read', 'info');
  };

  // Filtered & Sorted books calculation
  const filteredBooks = useMemo(() => {
    let result = [...books];

    // Special page constraints based on activeTab
    if (activeTab === 'buy') {
      result = result.filter(b => b.listingType === 'Buy / Sell' || (b.price > 0 && b.listingType !== 'Share / Borrow' && b.listingType !== 'Free Donation'));
    } else if (activeTab === 'share') {
      result = result.filter(b => b.listingType === 'Share / Borrow');
    } else if (activeTab === 'donate') {
      result = result.filter(b => b.listingType === 'Free Donation' || b.price === 0);
    } else if (activeTab === 'materials') {
      result = result.filter(b => 
        b.category === 'semester-notes' || 
        b.category === 'lab-manuals' || 
        b.category === 'pyq-papers' || 
        b.category === 'exam-prep' ||
        b.category === 'handwritten-notes'
      );
    }

    // Search query filter (matches title, author, category, genre, language, subject)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (b) =>
          b.title?.toLowerCase().includes(q) ||
          b.author?.toLowerCase().includes(q) ||
          b.categoryName?.toLowerCase().includes(q) ||
          b.genre?.toLowerCase().includes(q) ||
          b.language?.toLowerCase().includes(q) ||
          b.subject?.toLowerCase().includes(q) ||
          (b.department && b.department.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter((b) => b.category === selectedCategory);
    }

    // Language filter
    if (selectedLanguage !== 'All Languages') {
      result = result.filter((b) => b.language === selectedLanguage);
    }

    // Reader Audience filter
    if (selectedAudience !== 'All Readers') {
      result = result.filter((b) => b.targetAudience === selectedAudience);
    }

    // Department filter (for academic texts)
    if (selectedDepartment !== 'all') {
      result = result.filter((b) => b.department === selectedDepartment);
    }

    // Semester filter
    if (selectedSemester !== 'all') {
      result = result.filter((b) => b.semester === selectedSemester);
    }

    // Condition filter
    if (selectedCondition !== 'all') {
      result = result.filter((b) => b.condition === selectedCondition);
    }

    // Listing Type filter (if on 'buy' tab and user selects specific listing type)
    if (activeTab === 'buy' && selectedListingType !== 'all') {
      result = result.filter((b) => b.listingType === selectedListingType);
    }

    // Max Price in ₹ filter
    result = result.filter((b) => b.price <= maxPrice);

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => (b.rating || b.seller?.rating || 0) - (a.rating || a.seller?.rating || 0));
    }

    return result;
  }, [books, searchQuery, selectedCategory, selectedLanguage, selectedAudience, selectedDepartment, selectedSemester, selectedCondition, selectedListingType, maxPrice, sortBy, activeTab]);

  const isFiltered =
    searchQuery !== '' ||
    selectedCategory !== 'all' ||
    selectedLanguage !== 'All Languages' ||
    selectedAudience !== 'All Readers' ||
    selectedDepartment !== 'all' ||
    selectedSemester !== 'all' ||
    selectedCondition !== 'all' ||
    (activeTab === 'buy' && selectedListingType !== 'all') ||
    maxPrice < 1500 ||
    sortBy !== 'featured';

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedLanguage('All Languages');
    setSelectedAudience('All Readers');
    setSelectedDepartment('all');
    setSelectedSemester('all');
    setSelectedCondition('all');
    setSelectedListingType('all');
    setMaxPrice(1500);
    setSortBy('featured');
    showToast('Search filters reset', 'info');
  };

  const unreadMessagesCount = conversations.reduce((acc, c) => acc + (c.unread ? 1 : 0), 0) || 1;

  return (
    <div className="min-h-screen flex bg-[#F8F5EE] text-[#121212] selection:bg-neo-yellow selection:text-black">
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 duration-200">
          <div className="bg-black text-white px-4 py-3 border-2 border-neo-yellow shadow-neo flex items-center gap-3 font-mono-brutal text-xs font-bold">
            <CheckCircle2 className="w-4 h-4 text-neo-yellow stroke-[3]" />
            <span>{toast.text}</span>
          </div>
        </div>
      )}

      {/* 1. Persistent Left Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        unreadMessagesCount={unreadMessagesCount}
        wishlistCount={wishlist.length}
        activeOrdersCount={orders.length}
      />

      {/* 2. Main Dashboard Layout Area */}
      <div 
        className={`flex-1 flex flex-col min-h-screen transition-all duration-200 ${
          isSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
        }`}
      >
        {/* Top Navbar */}
        <TopNavbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          wishlistCount={wishlist.length}
          onOpenWishlist={() => setIsWishlistOpen(true)}
          onOpenSellModal={() => setIsSellModalOpen(true)}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          notifications={notifications}
          onMarkNotificationAsRead={handleMarkNotificationAsRead}
          onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
          onSelectTab={handleSelectTab}
          isSidebarCollapsed={isSidebarCollapsed}
          activeTab={activeTab}
        />

        {/* Dynamic Main Body Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          
          {/* TAB 1: DASHBOARD HOME */}
          {activeTab === 'dashboard' && (
            <DashboardHome
              onSelectTab={handleSelectTab}
              onOpenSellModal={() => setIsSellModalOpen(true)}
              books={books}
              ordersCount={orders.length}
              listingsCount={userListings.length}
              unreadMessagesCount={unreadMessagesCount}
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
              wishlist={wishlist}
              onOpenQuickView={setSelectedBookForModal}
              onOpenContactSeller={setContactSellerBook}
            />
          )}

          {/* TAB 2, 4, 5, 7: BUY / SHARE / DONATE / COLLEGE MATERIALS CATALOG */}
          {(activeTab === 'buy' || activeTab === 'share' || activeTab === 'donate' || activeTab === 'materials') && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b-3 border-black pb-4 gap-2">
                <div>
                  <div className="inline-block px-2.5 py-0.5 bg-neo-yellow border-2 border-black text-xs font-mono-brutal font-black uppercase mb-1 shadow-neo-sm">
                    {activeTab === 'share' ? 'Peer Borrowing & Lending (7-30 Days)' :
                     activeTab === 'donate' ? '100% Free Community Book Drops (₹0)' :
                     activeTab === 'materials' ? 'Semester Notes, Lab Manuals & PYQs' :
                     'Verified Books For Sale'}
                  </div>
                  <h2 className="text-3xl font-black uppercase tracking-tight">
                    {activeTab === 'share' ? 'Share & Borrow Books' :
                     activeTab === 'donate' ? 'Donate & Claim Free Books' :
                     activeTab === 'materials' ? 'College Materials & Papers' :
                     'Buy Books'}
                  </h2>
                </div>

                <p className="text-xs font-mono-brutal font-bold text-zinc-600">
                  {activeTab === 'buy' ? 'Browse and purchase pre-loved novels, textbooks, manga & notes in Indian Rupees (₹)' :
                   'Novels, Manga, Self-Help, Kids & Academic Materials in Indian Rupees (₹)'}
                </p>
              </div>

              {/* Filter Controls */}
              <BookFilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                selectedLanguage={selectedLanguage}
                onSelectLanguage={setSelectedLanguage}
                selectedAudience={selectedAudience}
                onSelectAudience={setSelectedAudience}
                selectedDepartment={selectedDepartment}
                onSelectDepartment={setSelectedDepartment}
                selectedSemester={selectedSemester}
                onSelectSemester={setSelectedSemester}
                selectedCondition={selectedCondition}
                onSelectCondition={setSelectedCondition}
                selectedListingType={selectedListingType}
                onSelectListingType={setSelectedListingType}
                maxPrice={maxPrice}
                onMaxPriceChange={setMaxPrice}
                sortBy={sortBy}
                onSortChange={setSortBy}
                onResetFilters={handleResetFilters}
                totalResults={filteredBooks.length}
                isFiltered={isFiltered}
              />

              {/* Books Grid */}
              {filteredBooks.length === 0 ? (
                <div className="bg-white neo-box p-12 text-center space-y-4 my-8">
                  <div className="w-16 h-16 bg-[#F8F5EE] border-2 border-black mx-auto flex items-center justify-center">
                    <AlertCircle className="w-8 h-8 text-zinc-400" />
                  </div>
                  <h3 className="text-2xl font-black uppercase">No Books Matched Filters</h3>
                  <p className="text-xs sm:text-sm font-medium text-zinc-600 max-w-md mx-auto">
                    Try selecting "All Categories", "All Languages", or widening your price filter.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="px-6 py-3 bg-neo-yellow neo-btn text-xs font-black uppercase tracking-wider"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredBooks.map((book) => (
                    <BookCard
                      key={book.id}
                      book={book}
                      onAddToCart={handleAddToCart}
                      onToggleWishlist={handleToggleWishlist}
                      isWishlisted={wishlist.some((w) => w.id === book.id)}
                      onOpenQuickView={setSelectedBookForModal}
                      onOpenContactSeller={setContactSellerBook}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB: COMMUNITY & BOOK CLUBS */}
          {activeTab === 'community' && (
            <CommunityView
              onSelectTab={handleSelectTab}
              onOpenQuickView={setSelectedBookForModal}
              books={books}
            />
          )}

          {/* TAB 3: DEDICATED SELL BOOKS PAGE */}
          {activeTab === 'sell' && (
            <SellView
              onAddBook={handleAddNewBook}
              userListings={userListings}
              onSelectTab={handleSelectTab}
            />
          )}

          {/* TAB 6: DEDICATED HANDWRITTEN NOTES VIEW */}
          {activeTab === 'notes' && (
            <NotesView
              notes={books.filter(b => b.category === 'handwritten-notes')}
              searchQuery={searchQuery}
              onAddToCart={handleAddToCart}
              onOpenQuickView={setSelectedBookForModal}
              onOpenContactSeller={setContactSellerBook}
              onToggleWishlist={handleToggleWishlist}
              wishlist={wishlist}
            />
          )}

          {/* TAB 8: MY ORDERS / HANDOVER VIEW */}
          {activeTab === 'orders' && (
            <OrdersView
              orders={orders}
              onOpenMessagesWithPeer={handleOpenMessagesWithPeer}
              onCompleteOrder={handleCompleteOrder}
              onSelectTab={handleSelectTab}
            />
          )}

          {/* TAB 9: MESSAGES & ENQUIRIES VIEW */}
          {activeTab === 'messages' && (
            <MessagesView
              conversations={conversations}
              onSendMessage={handleSendMessage}
              activePeerName={activePeerForChat}
            />
          )}

          {/* TAB 10: WISHLIST VIEW */}
          {activeTab === 'wishlist' && (
            <WishlistView
              wishlist={wishlist}
              onRemoveFromWishlist={(id) => {
                setWishlist((prev) => prev.filter((b) => b.id !== id));
                showToast('Removed from saved items', 'info');
              }}
              onAddToCart={handleAddToCart}
              onAddAllToCart={handleAddAllWishlistToCart}
              onOpenQuickView={setSelectedBookForModal}
              onOpenContactSeller={setContactSellerBook}
              onSelectTab={handleSelectTab}
            />
          )}

          {/* TAB 11: PROFILE & SELLER INVENTORY VIEW */}
          {activeTab === 'profile' && (
            <ProfileView
              userListings={userListings}
              onOpenSellModal={() => setIsSellModalOpen(true)}
              onToggleListingStatus={handleToggleListingStatus}
              onDeleteListing={handleDeleteListing}
            />
          )}

        </main>

        {/* Footer */}
        <Footer onNavigateCategory={setSelectedCategory} />
      </div>

      {/* Book Details Modal */}
      <BookDetailsModal
        book={selectedBookForModal}
        isOpen={Boolean(selectedBookForModal)}
        onClose={() => setSelectedBookForModal(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={selectedBookForModal ? wishlist.some((w) => w.id === selectedBookForModal.id) : false}
        onOpenContactSeller={setContactSellerBook}
      />

      {/* Contact Seller Modal */}
      <ContactSellerModal
        book={contactSellerBook}
        isOpen={Boolean(contactSellerBook)}
        onClose={() => setContactSellerBook(null)}
        onSendMessage={handleSendEnquiryFromModal}
      />

      {/* Sell / List a Book Modal (Quick modal triggered from top navbar button) */}
      <SellBookModal
        isOpen={isSellModalOpen}
        onClose={() => setIsSellModalOpen(false)}
        onAddBook={handleAddNewBook}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      {/* Wishlist Modal (Quick modal triggered from navbar button) */}
      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        onRemoveFromWishlist={(id) => {
          setWishlist((prev) => prev.filter((b) => b.id !== id));
          showToast('Removed from saved items', 'info');
        }}
        onAddToCart={handleAddToCart}
        onAddAllToCart={handleAddAllWishlistToCart}
      />

    </div>
  );
}
