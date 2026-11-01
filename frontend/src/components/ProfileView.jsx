import React, { useState } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  PlusCircle, 
  Package, 
  Eye, 
  MessageSquare, 
  Trash2,
  BookOpen,
  Sparkles,
  Award
} from 'lucide-react';

export default function ProfileView({
  userListings = [],
  onOpenSellModal,
  onToggleListingStatus,
  onDeleteListing
}) {
  const [favoriteGenres, setFavoriteGenres] = useState([
    'Fiction & Novels',
    'Sci-Fi & Fantasy',
    'Self-Help & Mindset',
    'Manga & Comics',
    'Computer Science Textbooks',
    'Indian Mythology'
  ]);

  const [availableGenres] = useState([
    'Mystery & Thrillers',
    'Biographies & Memoirs',
    'History & World Affairs',
    'Children Storybooks',
    'Poetry & Classics',
    'GATE & UPSC Prep'
  ]);

  const handleToggleGenre = (genre) => {
    if (favoriteGenres.includes(genre)) {
      setFavoriteGenres(prev => prev.filter(g => g !== genre));
    } else {
      setFavoriteGenres(prev => [...prev, genre]);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Reader & Contributor Campus Profile Card */}
      <div className="bg-white neo-box p-6 sm:p-8 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b-3 border-black">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-neo-pink text-white font-mono-brutal font-black text-2xl flex items-center justify-center border-3 border-black shadow-neo">
              RS
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
                  Rahul Sharma
                </h2>
                <span className="bg-green-100 text-green-800 border border-green-700 px-2 py-0.5 text-xs font-black font-mono-brutal flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 stroke-[2.5]" />
                  Verified Reader & Student
                </span>
                <span className="bg-neo-yellow border border-black px-2 py-0.5 text-xs font-black font-mono-brutal flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  Top Community Contributor
                </span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-zinc-700 mt-1 flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-zinc-600" />
                <span>Delhi Technological University (DTU) & Local Readers Circle</span>
              </p>
              <p className="text-xs font-mono-brutal text-zinc-600 mt-0.5">
                B.Tech in Computer Science • Avid Reader of Novels, Sci-Fi & Psychology
              </p>
            </div>
          </div>

          <button
            onClick={onOpenSellModal}
            className="w-full sm:w-auto px-5 py-3 bg-neo-mint neo-btn text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-4 h-4 stroke-[2.5]" />
            <span>List Another Book</span>
          </button>
        </div>

        {/* Reader & Marketplace Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6">
          <div className="bg-[#F8F5EE] border-2 border-black p-3 text-center">
            <span className="text-[10px] font-mono-brutal font-bold text-zinc-600 uppercase block">Active Listings</span>
            <span className="text-2xl font-black font-mono-brutal">{userListings.length}</span>
          </div>

          <div className="bg-[#F8F5EE] border-2 border-black p-3 text-center">
            <span className="text-[10px] font-mono-brutal font-bold text-zinc-600 uppercase block">Completed Handovers</span>
            <span className="text-2xl font-black font-mono-brutal">12</span>
          </div>

          <div className="bg-[#F8F5EE] border-2 border-black p-3 text-center">
            <span className="text-[10px] font-mono-brutal font-bold text-zinc-600 uppercase block">Community Rating</span>
            <span className="text-2xl font-black font-mono-brutal text-amber-500">4.95 ★</span>
          </div>

          <div className="bg-[#F8F5EE] border-2 border-black p-3 text-center">
            <span className="text-[10px] font-mono-brutal font-bold text-zinc-600 uppercase block">Total Saved / Donated</span>
            <span className="text-2xl font-black font-mono-brutal text-green-700">₹4,200</span>
          </div>
        </div>

        {/* 2026 Reading Goal Progress Bar */}
        <div className="mt-6 p-4 bg-[#FFFDF5] border-2 border-black space-y-2">
          <div className="flex items-center justify-between text-xs font-black">
            <span className="uppercase flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-black" />
              <span>2026 Community Reading Goal</span>
            </span>
            <span className="font-mono-brutal">14 of 25 Books Read (56%)</span>
          </div>
          <div className="w-full h-3.5 bg-zinc-200 border-2 border-black overflow-hidden p-0.5">
            <div className="h-full bg-neo-yellow border-r-2 border-black transition-all duration-500" style={{ width: '56%' }}></div>
          </div>
          <div className="text-[11px] font-mono-brutal text-zinc-600">
            🎯 Target: 25 books across fiction, self-help, and academic tech textbooks this year.
          </div>
        </div>

        {/* Favorite Genres & Reading Interests */}
        <div className="mt-6 pt-6 border-t-2 border-black/20 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-mono-brutal font-black uppercase text-zinc-700 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-neo-pink" />
              <span>Favourite Genres & Reading Interests:</span>
            </h4>
            <span className="text-[10px] font-mono-brutal text-zinc-500">Click to toggle interests</span>
          </div>

          {/* Active genres */}
          <div className="flex flex-wrap gap-2">
            {favoriteGenres.map((genre) => (
              <button
                key={genre}
                onClick={() => handleToggleGenre(genre)}
                className="px-3 py-1 bg-black text-white text-xs font-black font-mono-brutal uppercase border-2 border-black flex items-center gap-1.5 shadow-neo-sm hover:bg-zinc-800 transition-colors"
              >
                <span>{genre}</span>
                <span className="text-[10px] opacity-70">✕</span>
              </button>
            ))}

            {/* Inactive genres to add */}
            {availableGenres.filter(g => !favoriteGenres.includes(g)).map((genre) => (
              <button
                key={genre}
                onClick={() => handleToggleGenre(genre)}
                className="px-3 py-1 bg-[#F8F5EE] text-zinc-700 text-xs font-bold font-mono-brutal uppercase border-2 border-black hover:bg-neo-yellow transition-colors"
              >
                + {genre}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Seller & Reader Inventory Management Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b-3 border-black pb-3">
          <div>
            <div className="inline-block px-2.5 py-0.5 bg-neo-yellow border-2 border-black text-xs font-mono-brutal font-black uppercase mb-1 shadow-neo-sm">
              My Bookshelf
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight">
              Published Books & Materials ({userListings.length})
            </h3>
          </div>

          <span className="font-mono-brutal text-xs font-bold text-zinc-600 hidden sm:inline">
            Manage availability for campus and community readers
          </span>
        </div>

        {userListings.length === 0 ? (
          <div className="bg-white neo-box p-12 text-center space-y-4 my-4">
            <div className="w-16 h-16 bg-[#F8F5EE] border-2 border-black mx-auto flex items-center justify-center">
              <Package className="w-8 h-8 text-zinc-400" />
            </div>
            <h4 className="font-black text-xl uppercase">No Active Listings</h4>
            <p className="text-xs sm:text-sm font-medium text-zinc-600 max-w-md mx-auto">
              You haven't listed any books yet. Turn your finished novels, comics, or previous semester textbooks into cash with 0% commission.
            </p>
            <button
              onClick={onOpenSellModal}
              className="px-6 py-3 bg-neo-mint neo-btn text-xs font-black uppercase tracking-wider"
            >
              List Your First Book
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {userListings.map((listing) => (
              <div 
                key={listing.id}
                className="bg-white neo-box p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-brutal text-[10px] font-black uppercase bg-[#F8F5EE] border border-black px-1.5 py-0.5">
                      {listing.category || listing.department}
                    </span>
                    <span className="font-mono-brutal text-[10px] font-bold text-zinc-500">
                      {listing.subject}
                    </span>
                    <span className={`text-[10px] font-mono-brutal font-black uppercase px-2 py-0.5 border border-black ${
                      listing.status === 'Active' ? 'bg-neo-mint text-black' : 'bg-neo-yellow text-black'
                    }`}>
                      {listing.status}
                    </span>
                  </div>

                  <h4 className="font-black text-base leading-snug">{listing.title}</h4>
                  <p className="text-xs text-zinc-600 font-semibold">Author: {listing.author} • Condition: {listing.condition}</p>

                  <div className="flex items-center gap-4 text-xs font-mono-brutal text-zinc-600 pt-1">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" />
                      {listing.views} Reader Views
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5" />
                      {listing.enquiries} Enquiries
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col items-end justify-between w-full sm:w-auto gap-2">
                  <div className="font-mono-brutal text-xl font-black">
                    {listing.price === 0 ? 'FREE' : `₹${listing.price}`}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => onToggleListingStatus(listing.id)}
                      className="px-3 py-1.5 bg-[#F8F5EE] border-2 border-black text-xs font-bold uppercase hover:bg-zinc-200 transition-colors"
                    >
                      {listing.status === 'Active' ? 'Mark Reserved' : 'Mark Active'}
                    </button>

                    {onDeleteListing && (
                      <button
                        onClick={() => onDeleteListing(listing.id)}
                        className="p-1.5 border-2 border-black bg-white hover:bg-red-500 hover:text-white transition-colors"
                        title="Delete listing"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
