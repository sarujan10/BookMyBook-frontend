import React, { useState } from 'react';
import { 
  Users, 
  Sparkles, 
  MapPin, 
  Check, 
  ArrowRight, 
  Star, 
  PlusCircle
} from 'lucide-react';
import { COMMUNITY_CLUBS, COMMUNITY_SWAPS } from '../data/booksData';

export default function CommunityView({ 
  onSelectTab, 
  onOpenQuickView,
  books = []
}) {
  const [joinedClubs, setJoinedClubs] = useState(['club-1', 'club-4']);
  const [swaps, setSwaps] = useState(COMMUNITY_SWAPS);
  const [newSwap, setNewSwap] = useState({ offering: '', seeking: '', location: '' });
  const [showSwapForm, setShowSwapForm] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const showNotification = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2500);
  };

  const handleToggleClub = (clubId, clubName) => {
    if (joinedClubs.includes(clubId)) {
      setJoinedClubs(prev => prev.filter(id => id !== clubId));
      showNotification(`Left ${clubName}`);
    } else {
      setJoinedClubs(prev => [...prev, clubId]);
      showNotification(`Joined ${clubName}! You will receive circle meetup updates.`);
    }
  };

  const handlePostSwap = (e) => {
    e.preventDefault();
    if (!newSwap.offering.trim() || !newSwap.seeking.trim()) return;

    const createdSwap = {
      id: `swap-${Date.now()}`,
      reader: 'Rahul Sharma (You)',
      offering: newSwap.offering,
      seeking: newSwap.seeking,
      location: newSwap.location || 'Central Library / Canteen Steps',
      time: 'Just now',
      type: 'Community Swap Request'
    };

    setSwaps(prev => [createdSwap, ...prev]);
    setNewSwap({ offering: '', seeking: '', location: '' });
    setShowSwapForm(false);
    showNotification('Your book swap request was posted to the community board!');
  };

  // Highly-rated reader favorite books
  const communityFavorites = books.filter(b => b.rating >= 4.9).slice(0, 3);

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-3 duration-150">
          <div className="bg-black text-white px-4 py-3 border-2 border-neo-yellow shadow-neo flex items-center gap-2 font-mono-brutal text-xs font-bold">
            <Check className="w-4 h-4 text-neo-yellow stroke-[3]" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Community Hero Banner */}
      <div className="bg-neo-yellow neo-box p-6 sm:p-8 relative overflow-hidden bg-dot-pattern">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-white text-xs font-mono-brutal font-black uppercase">
            <Users className="w-3.5 h-3.5 text-neo-yellow" />
            <span>Inclusive Reader & Student Community</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-black leading-tight">
            Book Clubs, Peer Swaps & Literary Circles 📖
          </h1>

          <p className="text-sm sm:text-base font-bold text-zinc-800 leading-relaxed max-w-2xl">
            Connect with book lovers, students, and young readers. Exchange reviews, host local weekend reading meetups, and swap pre-loved novels with zero platform fees.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono-brutal font-bold">
            <span className="bg-white border-2 border-black px-2.5 py-1">
              👥 480+ Active Readers & Learners
            </span>
            <span className="bg-neo-mint border-2 border-black px-2.5 py-1">
              🔄 98 Successful Peer Swaps
            </span>
            <span className="bg-[#DDD6FE] border-2 border-black px-2.5 py-1">
              ☕ Campus & City Meetup Spots
            </span>
          </div>
        </div>
      </div>

      {/* Section 1: Active Reading Circles & Book Clubs */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b-3 border-black pb-3">
          <div>
            <div className="inline-block px-2.5 py-0.5 bg-neo-mint border-2 border-black text-xs font-mono-brutal font-black uppercase mb-1 shadow-neo-sm">
              Community Groups
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
              Active Book Clubs & Reading Circles
            </h2>
          </div>
          <span className="font-mono-brutal text-xs font-bold text-zinc-600 hidden sm:inline">
            Free to join • Weekly meetups
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {COMMUNITY_CLUBS.map((club) => {
            const isJoined = joinedClubs.includes(club.id);

            return (
              <div 
                key={club.id}
                className="bg-white neo-box p-5 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono-brutal text-[10px] font-black uppercase px-2 py-0.5 border border-black bg-[#F8F5EE]">
                      {club.membersCount} Members
                    </span>
                    <span className={`text-[10px] font-mono-brutal font-black uppercase px-2 py-0.5 border border-black ${club.color}`}>
                      Active Circle
                    </span>
                  </div>

                  <h3 className="font-black text-lg leading-snug">{club.name}</h3>

                  <div className="mt-3 p-3 bg-[#F8F5EE] border-2 border-black space-y-1.5 text-xs font-bold">
                    <div className="text-zinc-600 font-mono-brutal text-[11px] uppercase">Currently Discussing:</div>
                    <div className="font-black text-black">📖 {club.activeBook}</div>
                  </div>

                  <div className="mt-3 text-xs space-y-1 font-semibold text-zinc-700">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-red-600 flex-shrink-0" />
                      <span className="truncate">{club.location}</span>
                    </div>
                    <div className="text-[11px] font-mono-brutal text-zinc-500 pl-5">
                      ⏰ {club.meetingFrequency}
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {club.tags.map((t, i) => (
                      <span key={i} className="text-[10px] font-mono-brutal font-bold bg-white border border-black px-1.5 py-0.5">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t-2 border-black">
                  <button
                    onClick={() => handleToggleClub(club.id, club.name)}
                    className={`w-full py-2.5 font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 border-2 border-black ${
                      isJoined 
                        ? 'bg-black text-white hover:bg-zinc-800' 
                        : 'bg-neo-yellow neo-btn text-black'
                    }`}
                  >
                    {isJoined ? (
                      <>
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>Joined Circle</span>
                      </>
                    ) : (
                      <>
                        <Users className="w-4 h-4 stroke-[2.5]" />
                        <span>Join Book Club</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: Community Peer Swap Board ("Have / Want") */}
      <section className="bg-white neo-box p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-black pb-4">
          <div>
            <div className="inline-block px-2.5 py-0.5 bg-neo-yellow border-2 border-black text-xs font-mono-brutal font-black uppercase mb-1 shadow-neo-sm">
              Circular Exchange
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight">
              Community Peer Book Swap Board
            </h3>
            <p className="text-xs font-semibold text-zinc-600 mt-0.5">
              Have a book you finished reading? Trade directly with another reader for something on your TBR!
            </p>
          </div>

          <button
            onClick={() => setShowSwapForm(!showSwapForm)}
            className="px-4 py-2.5 bg-neo-mint neo-btn text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 self-start sm:self-auto"
          >
            <PlusCircle className="w-4 h-4 stroke-[2.5]" />
            <span>{showSwapForm ? 'Close Form' : 'Post Swap Request'}</span>
          </button>
        </div>

        {/* Swap Submission Form */}
        {showSwapForm && (
          <form onSubmit={handlePostSwap} className="bg-[#FFFDF5] border-2 border-black p-4 space-y-3 animate-in fade-in">
            <h4 className="font-black text-sm uppercase">Post a Book Exchange Request</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-mono-brutal font-black uppercase mb-1">
                  Book You Are Offering:
                </label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. The Psychology of Money"
                  value={newSwap.offering}
                  onChange={(e) => setNewSwap({ ...newSwap, offering: e.target.value })}
                  className="w-full p-2 bg-white border-2 border-black text-xs font-bold focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-brutal font-black uppercase mb-1">
                  Book You Want in Return:
                </label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Sapiens or Project Hail Mary"
                  value={newSwap.seeking}
                  onChange={(e) => setNewSwap({ ...newSwap, seeking: e.target.value })}
                  className="w-full p-2 bg-white border-2 border-black text-xs font-bold focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-brutal font-black uppercase mb-1">
                  Preferred Meetup Location:
                </label>
                <input 
                  type="text"
                  placeholder="e.g. Central Library / Cafe"
                  value={newSwap.location}
                  onChange={(e) => setNewSwap({ ...newSwap, location: e.target.value })}
                  className="w-full p-2 bg-white border-2 border-black text-xs font-bold focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2 bg-neo-yellow neo-btn text-xs font-black uppercase"
              >
                Publish to Community Board
              </button>
            </div>
          </form>
        )}

        {/* Swaps List */}
        <div className="space-y-3">
          {swaps.map((swap) => (
            <div 
              key={swap.id}
              className="bg-[#F8F5EE] border-2 border-black p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono-brutal text-[10px] font-black uppercase bg-black text-white px-2 py-0.5">
                    {swap.type}
                  </span>
                  <span className="font-mono-brutal text-[10px] font-bold text-zinc-500">
                    Posted by <strong className="text-black">{swap.reader}</strong> • {swap.time}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1 text-sm font-black">
                  <span className="bg-neo-yellow border border-black px-2 py-0.5">
                    Offering: {swap.offering}
                  </span>
                  <span>⇄</span>
                  <span className="bg-[#BAE6FD] border border-black px-2 py-0.5">
                    Seeking: {swap.seeking}
                  </span>
                </div>

                <div className="text-xs font-mono-brutal text-zinc-600 flex items-center gap-1 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-red-600 flex-shrink-0" />
                  <span>Meetup: {swap.location}</span>
                </div>
              </div>

              <button
                onClick={() => onSelectTab('messages')}
                className="px-4 py-2 bg-white border-2 border-black text-xs font-bold uppercase hover:bg-black hover:text-white transition-colors self-start sm:self-auto"
              >
                Respond to Swap
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Community Spotlight Favorites */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b-3 border-black pb-3">
          <div>
            <div className="inline-block px-2.5 py-0.5 bg-neo-pink text-white border-2 border-black text-xs font-mono-brutal font-black uppercase mb-1 shadow-neo-sm">
              Reader Favorites
            </div>
            <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
              Community Top Rated (4.9+ ★)
            </h3>
          </div>

          <button
            onClick={() => onSelectTab('buy')}
            className="font-mono-brutal text-xs font-black uppercase underline hover:text-neo-pink flex items-center gap-1"
          >
            <span>Explore All Books</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {communityFavorites.map((book) => (
            <div 
              key={book.id}
              className="bg-white neo-box p-5 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono-brutal text-[10px] font-black uppercase bg-neo-yellow border border-black px-2 py-0.5">
                    {book.categoryName}
                  </span>
                  <span className="font-mono-brutal text-xs font-black text-amber-600 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>{book.rating} ★ ({book.reviewsCount})</span>
                  </span>
                </div>

                <h4 
                  onClick={() => onOpenQuickView(book)}
                  className="font-black text-base line-clamp-2 cursor-pointer hover:underline"
                >
                  {book.title}
                </h4>

                <p className="text-xs text-zinc-600 font-semibold mt-1">
                  By {book.author}
                </p>

                {book.reviews && book.reviews.length > 0 && (
                  <div className="mt-3 p-2.5 bg-[#FFFDF5] border border-black text-xs italic text-zinc-700">
                    "{book.reviews[0].comment}"
                    <div className="not-italic font-mono-brutal text-[10px] text-zinc-500 text-right mt-1">
                      — {book.reviews[0].reader}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t-2 border-black flex items-center justify-between">
                <span className="font-mono-brutal text-base font-black">
                  {book.price === 0 ? 'FREE' : `₹${book.price}`}
                </span>

                <button
                  onClick={() => onOpenQuickView(book)}
                  className="px-3 py-1.5 bg-neo-mint neo-btn text-xs font-black uppercase"
                >
                  View Details & Reviews
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Safe Meetup Guidelines */}
      <div className="p-5 bg-[#F8F5EE] border-3 border-black neo-box-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-neo-yellow border-2 border-black flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h5 className="font-black text-sm uppercase">Safe Community Exchanges</h5>
            <p className="text-xs text-zinc-700 font-medium">
              Always meet in public daylight spots (Central Library, College Canteens, Metro Stations, or Book Cafes). Inspect pages together before cash or UPI exchange.
            </p>
          </div>
        </div>

        <span className="font-mono-brutal text-xs font-black uppercase bg-black text-white px-3 py-1.5 whitespace-nowrap">
          0% COMMISSION • 100% COMMUNITY
        </span>
      </div>

    </div>
  );
}
