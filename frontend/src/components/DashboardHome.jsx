import React, { useState } from 'react';
import { 
  ShoppingBag, 
  PlusCircle, 
  RefreshCw, 
  HeartHandshake, 
  BookOpen, 
  Package, 
  MessageSquare, 
  ArrowRight, 
  Sparkles, 
  Users, 
  Compass, 
  Zap, 
  TrendingUp, 
  Smile, 
  ShieldCheck 
} from 'lucide-react';
import BookCard from './BookCard';

export default function DashboardHome({
  onSelectTab,
  onOpenSellModal,
  books = [],
  ordersCount = 0,
  listingsCount = 0,
  unreadMessagesCount = 0,
  onAddToCart,
  onToggleWishlist,
  wishlist = [],
  onOpenQuickView,
  onOpenContactSeller
}) {
  // Time-based greeting initialized on mount
  const [greeting] = useState(() => {
    const currentHour = new Date().getHours();
    if (currentHour < 12) return 'Good Morning';
    if (currentHour < 17) return 'Good Afternoon';
    return 'Good Evening';
  });

  // Curated subsets across diverse genres
  const trendingNovels = books.filter(b => 
    b.category === 'fiction' || 
    b.category === 'self-help' || 
    b.category === 'mystery-thriller' || 
    b.category === 'fantasy-scifi' ||
    b.category === 'comics-manga'
  ).slice(0, 4);

  const affordableGems = books.filter(b => b.price > 0 && b.price <= 199).slice(0, 4);

  const academicMaterials = books.filter(b => 
    b.category === 'engineering-textbooks' || 
    b.category === 'handwritten-notes' || 
    b.category === 'exam-prep' ||
    b.category === 'pyq-papers'
  ).slice(0, 4);

  const recentlyListed = books.slice(0, 4);

  const GENRE_DISCOVERY_TILES = [
    { id: 'fiction', name: 'Fiction & Novels', desc: 'Bestsellers, Drama & Thrillers', icon: BookOpen, color: 'bg-[#DDD6FE]', count: '8 Titles' },
    { id: 'self-help', name: 'Mindset & Self-Help', desc: 'Atomic Habits, Finance & Psychology', icon: TrendingUp, color: 'bg-[#C4B5FD]', count: '7 Titles' },
    { id: 'comics-manga', name: 'Comics & Manga', desc: 'Attack on Titan, Amar Chitra Katha', icon: Zap, color: 'bg-[#FDE047]', count: '6 Volumes' },
    { id: 'children-books', name: 'Kids & Family', desc: 'Ruskin Bond, Fables & Stories', icon: Smile, color: 'bg-[#FED7AA]', count: '5 Titles' },
    { id: 'engineering-textbooks', name: 'College Textbooks', desc: 'Cormen, Korth, BS Grewal & More', icon: Compass, color: 'bg-[#86EFAC]', count: '8 Core Books' },
    { id: 'handwritten-notes', name: 'Topper Notes', desc: 'Handwritten Spiral Notes & Solved PYQs', icon: Sparkles, color: 'bg-neo-yellow', count: '6 Subjects' },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-200">
      
      {/* 1. Welcoming Hero Banner for ALL Readers */}
      <div className="bg-neo-yellow neo-box p-6 sm:p-8 md:p-10 relative overflow-hidden bg-dot-pattern">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-white text-xs font-mono-brutal font-black uppercase">
            <Sparkles className="w-3.5 h-3.5 text-neo-yellow" />
            <span>Inclusive Reader Marketplace & Community</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-black leading-tight">
            {greeting}, Rahul! 📚
          </h1>

          <p className="text-sm sm:text-base font-bold text-zinc-800 leading-relaxed max-w-2xl">
            Discover bestselling novels, manga, children’s classics, and semester textbooks — or pass forward your pre-loved books with <strong>₹0 platform fee</strong>.
          </p>

          {/* Quick Audience & Genre Filter Chips */}
          <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono-brutal font-bold">
            <button
              onClick={() => onSelectTab('buy')}
              className="bg-black text-white px-3 py-1.5 hover:bg-zinc-800 transition-colors border border-black shadow-neo-sm"
            >
              🌟 All Books
            </button>
            <button
              onClick={() => onSelectTab('buy')}
              className="bg-white border-2 border-black px-3 py-1.5 hover:bg-neo-yellow transition-colors"
            >
              📖 Novels & Fiction
            </button>
            <button
              onClick={() => onSelectTab('buy')}
              className="bg-white border-2 border-black px-3 py-1.5 hover:bg-neo-mint transition-colors"
            >
              🧠 Self-Help & Growth
            </button>
            <button
              onClick={() => onSelectTab('buy')}
              className="bg-white border-2 border-black px-3 py-1.5 hover:bg-[#FDE047] transition-colors"
            >
              🎨 Manga & Comics
            </button>
            <button
              onClick={() => onSelectTab('materials')}
              className="bg-white border-2 border-black px-3 py-1.5 hover:bg-[#86EFAC] transition-colors"
            >
              🎓 College & Exams
            </button>
            <button
              onClick={() => onSelectTab('donate')}
              className="bg-neo-mint border-2 border-black px-3 py-1.5 hover:bg-white transition-colors"
            >
              🤝 Free Book Drops (₹0)
            </button>
          </div>

          {/* Trust badges */}
          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono-brutal font-bold">
            <span className="bg-white border-2 border-black px-2.5 py-1 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-green-700" />
              <span>Verified Readers & Students</span>
            </span>
            <span className="bg-neo-mint border-2 border-black px-2.5 py-1">
              ✓ Free Campus & City Handover
            </span>
            <span className="bg-white border-2 border-black px-2.5 py-1">
              ⚡ 0% Platform Commission
            </span>
          </div>
        </div>
      </div>

      {/* 2. Summary Bento Cards (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Available Books */}
        <div 
          onClick={() => onSelectTab('buy')}
          className="bg-white neo-box p-5 cursor-pointer hover:-translate-y-1 hover:shadow-neo transition-all group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-brutal text-xs font-black uppercase text-zinc-500">Book Catalog</span>
            <div className="w-9 h-9 bg-neo-yellow border-2 border-black flex items-center justify-center group-hover:rotate-6 transition-transform">
              <BookOpen className="w-5 h-5 stroke-[2.5]" />
            </div>
          </div>
          <div className="my-3">
            <div className="text-3xl font-black font-mono-brutal">{books.length}+</div>
            <p className="text-xs font-bold text-zinc-700">Books Across 18 Categories</p>
          </div>
          <div className="pt-2 border-t border-black/20 flex items-center justify-between text-xs font-mono-brutal font-bold text-black group-hover:underline">
            <span>Buy Books</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Card 2: My Listings */}
        <div 
          onClick={() => onSelectTab('profile')}
          className="bg-[#C4B5FD] neo-box p-5 cursor-pointer hover:-translate-y-1 hover:shadow-neo transition-all group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-brutal text-xs font-black uppercase text-zinc-800">My Shelf</span>
            <div className="w-9 h-9 bg-white border-2 border-black flex items-center justify-center group-hover:rotate-6 transition-transform">
              <PlusCircle className="w-5 h-5 stroke-[2.5]" />
            </div>
          </div>
          <div className="my-3">
            <div className="text-3xl font-black font-mono-brutal">{listingsCount}</div>
            <p className="text-xs font-bold text-zinc-800">Active Listings Published</p>
          </div>
          <div className="pt-2 border-t border-black/20 flex items-center justify-between text-xs font-mono-brutal font-bold text-black group-hover:underline">
            <span>Manage Inventory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Card 3: Active Orders */}
        <div 
          onClick={() => onSelectTab('orders')}
          className="bg-neo-mint neo-box p-5 cursor-pointer hover:-translate-y-1 hover:shadow-neo transition-all group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-brutal text-xs font-black uppercase text-zinc-800">My Orders</span>
            <div className="w-9 h-9 bg-white border-2 border-black flex items-center justify-center group-hover:rotate-6 transition-transform">
              <Package className="w-5 h-5 stroke-[2.5]" />
            </div>
          </div>
          <div className="my-3">
            <div className="text-3xl font-black font-mono-brutal">{ordersCount}</div>
            <p className="text-xs font-bold text-zinc-800">Active Handover Requests</p>
          </div>
          <div className="pt-2 border-t border-black/20 flex items-center justify-between text-xs font-mono-brutal font-bold text-black group-hover:underline">
            <span>Track Handover</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Card 4: Reader Messages */}
        <div 
          onClick={() => onSelectTab('messages')}
          className="bg-[#FED7AA] neo-box p-5 cursor-pointer hover:-translate-y-1 hover:shadow-neo transition-all group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-brutal text-xs font-black uppercase text-zinc-800">Reader Chat</span>
            <div className="w-9 h-9 bg-white border-2 border-black flex items-center justify-center group-hover:rotate-6 transition-transform">
              <MessageSquare className="w-5 h-5 stroke-[2.5]" />
            </div>
          </div>
          <div className="my-3">
            <div className="text-3xl font-black font-mono-brutal">{unreadMessagesCount}</div>
            <p className="text-xs font-bold text-zinc-800">Unread Enquiries & Swaps</p>
          </div>
          <div className="pt-2 border-t border-black/20 flex items-center justify-between text-xs font-mono-brutal font-bold text-black group-hover:underline">
            <span>Open Messages</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* 3. Quick Actions Row */}
      <div className="bg-white neo-box p-6 space-y-4">
        <div className="flex items-center justify-between border-b-2 border-black pb-3">
          <div>
            <span className="text-xs font-mono-brutal font-black uppercase text-zinc-500">Fast Lane</span>
            <h3 className="text-xl font-black uppercase">How Do You Want to Interact Today?</h3>
          </div>
          <span className="text-xs font-mono-brutal font-bold text-zinc-600 hidden sm:inline">
            Choose your reading journey
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            onClick={() => onSelectTab('buy')}
            className="p-4 bg-[#F8F5EE] border-2 border-black hover:bg-neo-yellow neo-box-hover text-left space-y-1 transition-all"
          >
            <div className="w-8 h-8 bg-black text-white flex items-center justify-center mb-2">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div className="font-black text-sm uppercase">Buy Books</div>
            <p className="text-[11px] font-medium text-zinc-600">Novels, Manga & Textbooks</p>
          </button>

          <button
            onClick={onOpenSellModal}
            className="p-4 bg-[#F8F5EE] border-2 border-black hover:bg-neo-mint neo-box-hover text-left space-y-1 transition-all"
          >
            <div className="w-8 h-8 bg-neo-mint text-black border border-black flex items-center justify-center mb-2">
              <PlusCircle className="w-4 h-4 stroke-[2.5]" />
            </div>
            <div className="font-black text-sm uppercase">Sell a Book</div>
            <p className="text-[11px] font-medium text-zinc-600">0% fee • Keep 100% earnings</p>
          </button>

          <button
            onClick={() => onSelectTab('share')}
            className="p-4 bg-[#F8F5EE] border-2 border-black hover:bg-[#BAE6FD] neo-box-hover text-left space-y-1 transition-all"
          >
            <div className="w-8 h-8 bg-[#38BDF8] text-black border border-black flex items-center justify-center mb-2">
              <RefreshCw className="w-4 h-4 stroke-[2.5]" />
            </div>
            <div className="font-black text-sm uppercase">Share & Borrow</div>
            <p className="text-[11px] font-medium text-zinc-600">7 to 30 day community loans</p>
          </button>

          <button
            onClick={() => onSelectTab('donate')}
            className="p-4 bg-[#F8F5EE] border-2 border-black hover:bg-[#FCA5A5] neo-box-hover text-left space-y-1 transition-all"
          >
            <div className="w-8 h-8 bg-[#EF4444] text-white border border-black flex items-center justify-center mb-2">
              <HeartHandshake className="w-4 h-4" />
            </div>
            <div className="font-black text-sm uppercase">Donate Books</div>
            <p className="text-[11px] font-medium text-zinc-600">Pass on books for free ₹0</p>
          </button>
        </div>
      </div>

      {/* 4. SECTION 1: 🔥 Trending Novels & Reader Favourites */}
      <section className="space-y-4">
        <div className="flex items-end justify-between border-b-3 border-black pb-3">
          <div>
            <div className="inline-block px-2.5 py-0.5 bg-neo-pink text-white border-2 border-black text-xs font-mono-brutal font-black uppercase mb-1 shadow-neo-sm">
              Popular Reads
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
              Trending Novels & Community Favourites
            </h2>
          </div>
          <button
            onClick={() => onSelectTab('buy')}
            className="font-mono-brutal text-xs font-black uppercase underline hover:text-neo-pink flex items-center gap-1"
          >
            <span>View All Novels</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingNovels.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlist.some(w => w.id === book.id)}
              onOpenQuickView={onOpenQuickView}
              onOpenContactSeller={onOpenContactSeller}
            />
          ))}
        </div>
      </section>

      {/* 5. SECTION 2: 🏷️ Bento Genre Discovery */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b-3 border-black pb-3">
          <div>
            <div className="inline-block px-2.5 py-0.5 bg-neo-yellow border-2 border-black text-xs font-mono-brutal font-black uppercase mb-1 shadow-neo-sm">
              Categories
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
              Explore by Reading Interests
            </h2>
          </div>
          <span className="font-mono-brutal text-xs font-bold text-zinc-600 hidden sm:inline">
            Curated shelves for every reader
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {GENRE_DISCOVERY_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <div
                key={tile.id}
                onClick={() => onSelectTab('buy')}
                className={`${tile.color} neo-box p-4 flex flex-col justify-between cursor-pointer hover:-translate-y-1 hover:shadow-neo transition-all group`}
              >
                <div>
                  <div className="w-8 h-8 bg-white border-2 border-black flex items-center justify-center mb-2 group-hover:rotate-6 transition-transform">
                    <Icon className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <h4 className="font-black text-xs uppercase leading-tight line-clamp-1">{tile.name}</h4>
                  <p className="text-[10px] text-zinc-700 font-medium line-clamp-2 mt-1">{tile.desc}</p>
                </div>
                <div className="mt-3 pt-2 border-t border-black/20 text-[10px] font-mono-brutal font-bold text-zinc-800">
                  {tile.count}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. SECTION 3: 💰 Affordable Pre-Loved Books Under ₹199 */}
      <section className="space-y-4">
        <div className="flex items-end justify-between border-b-3 border-black pb-3">
          <div>
            <div className="inline-block px-2.5 py-0.5 bg-[#86EFAC] text-black border-2 border-black text-xs font-mono-brutal font-black uppercase mb-1 shadow-neo-sm">
              Pocket Friendly
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
              Pre-Loved Bargains Under ₹199
            </h2>
          </div>
          <button
            onClick={() => onSelectTab('buy')}
            className="font-mono-brutal text-xs font-black uppercase underline hover:text-neo-pink flex items-center gap-1"
          >
            <span>See Budget Picks</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {affordableGems.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlist.some(w => w.id === book.id)}
              onOpenQuickView={onOpenQuickView}
              onOpenContactSeller={onOpenContactSeller}
            />
          ))}
        </div>
      </section>

      {/* 7. SECTION 4: 🎓 College & Academic Hub Spotlight */}
      <section className="bg-white neo-box p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-black pb-4 gap-2">
          <div>
            <div className="inline-block px-2.5 py-0.5 bg-neo-yellow border-2 border-black text-xs font-mono-brutal font-black uppercase mb-1 shadow-neo-sm">
              Academic Hub
            </div>
            <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
              College Textbooks, Solved PYQs & Topper Notes
            </h3>
            <p className="text-xs font-bold text-zinc-600 mt-0.5">
              Save up to 80% on university syllabus books passed on by senior batches
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onSelectTab('materials')}
              className="px-3 py-2 bg-[#F8F5EE] border-2 border-black text-xs font-bold uppercase hover:bg-neo-yellow"
            >
              All College Materials
            </button>
            <button
              onClick={() => onSelectTab('notes')}
              className="px-3 py-2 bg-neo-mint neo-btn text-xs font-black uppercase"
            >
              Handwritten Notes
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {academicMaterials.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlist.some(w => w.id === book.id)}
              onOpenQuickView={onOpenQuickView}
              onOpenContactSeller={onOpenContactSeller}
            />
          ))}
        </div>
      </section>

      {/* 8. SECTION 5: 🆕 Fresh Community Uploads */}
      <section className="space-y-4">
        <div className="flex items-end justify-between border-b-3 border-black pb-3">
          <div>
            <div className="inline-block px-2.5 py-0.5 bg-neo-yellow border-2 border-black text-xs font-mono-brutal font-black uppercase mb-1 shadow-neo-sm">
              Just Added
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
              Recently Listed Books
            </h2>
          </div>
          <button
            onClick={() => onSelectTab('buy')}
            className="font-mono-brutal text-xs font-black uppercase underline hover:text-neo-pink flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recentlyListed.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlist.some(w => w.id === book.id)}
              onOpenQuickView={onOpenQuickView}
              onOpenContactSeller={onOpenContactSeller}
            />
          ))}
        </div>
      </section>

      {/* 9. SECTION 6: 👥 Reader Community Spotlight */}
      <div className="p-6 bg-[#DDD6FE] border-3 border-black neo-box-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-black text-white text-xs font-mono-brutal font-black uppercase">
            <Users className="w-3.5 h-3.5 text-neo-yellow" />
            <span>Community Spotlight</span>
          </div>
          <h4 className="text-xl sm:text-2xl font-black uppercase">
            Join Local Book Clubs & Weekly Reading Circles
          </h4>
          <p className="text-xs font-semibold text-zinc-800 leading-relaxed">
            Discuss plot twists, share your reading goals, and trade finished novels in person at local coffee shops or campus library steps.
          </p>
        </div>

        <button
          onClick={() => onSelectTab('community')}
          className="px-6 py-3 bg-neo-yellow neo-btn text-xs font-black uppercase tracking-wider flex items-center gap-2 whitespace-nowrap self-start md:self-auto"
        >
          <span>Explore Book Clubs</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
