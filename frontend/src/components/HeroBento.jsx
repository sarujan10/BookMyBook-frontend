import React from 'react';
import { 
  Search, 
  ArrowRight, 
  Zap, 
  ShieldCheck, 
  Recycle, 
  TrendingUp, 
  Star, 
  CheckCircle2, 
  Bookmark 
} from 'lucide-react';
import { POPULAR_TAGS } from '../data/booksData';
import BookCover from './BookCover';

export default function HeroBento({ 
  onSearchSubmit, 
  searchQuery, 
  setSearchQuery, 
  onTagClick,
  spotlightBook,
  onAddToCart,
  onOpenQuickView
}) {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(searchQuery);
    }
    const featuredSection = document.getElementById('featured');
    if (featuredSection) {
      featuredSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Bento Grid */}
      <div className="grid grid-cols-12 gap-5 md:gap-6">

        {/* BENTO CARD 1: MAIN HERO STATEMENT (Col 12 / Lg 8) */}
        <div className="col-span-12 lg:col-span-8 bg-white neo-box p-6 sm:p-8 md:p-10 flex flex-col justify-between relative overflow-hidden bg-dot-pattern">
          {/* Decorative Corner Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-neo-yellow border-2 border-black font-mono-brutal text-xs font-black uppercase mb-4 self-start shadow-neo-sm">
            <Zap className="w-3.5 h-3.5 fill-black" />
            <span>Community-Powered Marketplace</span>
          </div>

          <div className="space-y-4 my-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.05] text-[#121212]">
              BUY. SELL. <span className="bg-neo-yellow px-2 py-0.5 border-2 border-black inline-block -rotate-1 shadow-neo-sm">READ.</span> REPEAT.
            </h1>
            
            <p className="text-base sm:text-lg text-zinc-700 font-medium max-w-2xl leading-relaxed">
              Give pre-loved books a second life. Discover rare first-editions, engineering tomes, and binge-worthy paperbacks at up to <strong className="text-black font-extrabold underline decoration-neo-pink decoration-4">70% off retail</strong> with 100% verified seller ratings.
            </p>

            {/* Interactive Search Bar in Hero */}
            <form onSubmit={handleFormSubmit} className="pt-2">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by title, author, genre, or ISBN..."
                    className="w-full h-14 pl-12 pr-4 bg-[#F8F5EE] border-3 border-black text-black font-semibold placeholder:text-zinc-500 focus:outline-none focus:bg-white focus:shadow-neo transition-all text-base"
                  />
                  <Search className="w-6 h-6 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-800" />
                </div>
                <button
                  type="submit"
                  className="h-14 px-8 bg-neo-yellow neo-btn text-sm uppercase tracking-wider font-black text-black flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>Explore Books</span>
                  <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                </button>
              </div>
            </form>

            {/* Popular Tags */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="font-mono-brutal text-xs font-bold text-zinc-500 uppercase">Popular:</span>
              {POPULAR_TAGS.map((tag, idx) => (
                <button
                  key={idx}
                  onClick={() => onTagClick(tag)}
                  className="px-2.5 py-1 text-xs font-bold bg-[#F4EFE6] border border-black hover:bg-black hover:text-white transition-all hover:-translate-y-0.5"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Trust Row */}
          <div className="mt-6 pt-4 border-t-2 border-black flex flex-wrap items-center justify-between gap-4 text-xs font-mono-brutal font-bold">
            <div className="flex items-center gap-2 text-zinc-800">
              <CheckCircle2 className="w-4 h-4 text-green-600 stroke-[3]" />
              <span>Free Campus Handover</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-800">
              <CheckCircle2 className="w-4 h-4 text-green-600 stroke-[3]" />
              <span>Verified Condition Grading</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-800">
              <CheckCircle2 className="w-4 h-4 text-green-600 stroke-[3]" />
              <span>Instant Seller Payouts</span>
            </div>
          </div>
        </div>

        {/* BENTO CARD 2: SPOTLIGHT BOOK OF THE DAY (Col 12 / Lg 4) */}
        <div className="col-span-12 lg:col-span-4 bg-[#FFE500] neo-box p-6 flex flex-col justify-between relative">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="bg-black text-white px-2.5 py-1 text-[11px] font-black uppercase tracking-wider font-mono-brutal">
                ⭐ Deal of the Day
              </span>
              <span className="bg-neo-pink text-white text-xs font-black px-2 py-0.5 border border-black">
                SAVE 45%
              </span>
            </div>

            {spotlightBook && (
              <div className="space-y-4">
                {/* Book Cover Container */}
                <div 
                  onClick={() => onOpenQuickView(spotlightBook)}
                  className="relative group cursor-pointer border-3 border-black bg-white p-3 shadow-neo-sm hover:shadow-neo transition-all"
                >
                  <BookCover
                    book={spotlightBook}
                    alt={spotlightBook.title}
                    className="w-full h-52 object-cover border-2 border-black group-hover:scale-[1.02] transition-transform"
                  />
                  <div className="absolute top-5 right-5 bg-neo-yellow border-2 border-black px-2 py-0.5 font-black text-xs">
                    {spotlightBook.condition}
                  </div>
                </div>

                <div>
                  <h3 
                    onClick={() => onOpenQuickView(spotlightBook)}
                    className="font-black text-xl leading-tight line-clamp-1 hover:underline cursor-pointer"
                  >
                    {spotlightBook.title}
                  </h3>
                  <p className="text-xs font-bold text-zinc-700 mt-0.5">
                    by {spotlightBook.author}
                  </p>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1.5 mt-2">
                    <div className="flex text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-500 stroke-black stroke-[1.5]" />
                      ))}
                    </div>
                    <span className="font-mono-brutal text-xs font-black">
                      {spotlightBook.rating} ({spotlightBook.reviewsCount})
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Pricing & Quick Action */}
          {spotlightBook && (
            <div className="pt-4 border-t-2 border-black mt-4">
              <div className="flex items-baseline justify-between mb-3">
                <div>
                  <span className="text-2xl font-black font-mono-brutal">₹{spotlightBook.price}</span>
                  {spotlightBook.originalPrice > spotlightBook.price && (
                    <span className="text-sm font-bold text-zinc-600 line-through ml-2">
                      ₹{spotlightBook.originalPrice}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-mono-brutal font-bold text-zinc-800">
                  Campus Verified
                </span>
              </div>

              <button
                onClick={() => onAddToCart(spotlightBook)}
                className="w-full py-3 bg-black text-white neo-btn border-black hover:bg-zinc-800 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Bookmark className="w-4 h-4" />
                <span>Claim Deal Now</span>
              </button>
            </div>
          )}
        </div>

        {/* BENTO CARD 3: MARKETPLACE PULSE STATS (Col 12 / Sm 6 / Lg 4) */}
        <div className="col-span-12 sm:col-span-6 lg:col-span-4 bg-neo-mint neo-box p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono-brutal text-xs font-black uppercase tracking-wider bg-white border border-black px-2 py-0.5">
              Marketplace Pulse
            </span>
            <TrendingUp className="w-5 h-5 text-black stroke-[2.5]" />
          </div>

          <div className="my-4 space-y-3">
            <div>
              <div className="text-3xl sm:text-4xl font-black font-mono-brutal tracking-tight">48,250+</div>
              <p className="text-xs font-bold text-zinc-800 uppercase tracking-wide">Pre-Loved Books In Circulation</p>
            </div>
            <div className="border-t border-black/40 pt-2">
              <div className="text-2xl font-black font-mono-brutal">18,400+</div>
              <p className="text-xs font-bold text-zinc-800 uppercase tracking-wide">Active Bookworm Members</p>
            </div>
          </div>

          <div className="text-[11px] font-mono-brutal font-bold bg-white/70 border border-black p-2 text-center">
            🔥 Over 320 books re-homed in the last 24 hours
          </div>
        </div>

        {/* BENTO CARD 4: SUSTAINABILITY & CIRCULAR IMPACT (Col 12 / Sm 6 / Lg 4) */}
        <div className="col-span-12 sm:col-span-6 lg:col-span-4 bg-[#BAE6FD] neo-box p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono-brutal text-xs font-black uppercase tracking-wider bg-white border border-black px-2 py-0.5">
              Circular Economy
            </span>
            <Recycle className="w-5 h-5 text-black stroke-[2.5]" />
          </div>

          <div className="my-4">
            <h3 className="text-2xl font-black leading-tight">
              120,000+ Books Saved From Landfills
            </h3>
            <p className="text-xs font-semibold text-zinc-800 mt-2 leading-relaxed">
              Every book bought and sold on BookMyBook prevents deforestation and cuts paper production carbon by 85%.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-black font-mono-brutal bg-white border border-black px-3 py-2">
            <span>🌿 100% Recycled Kraft Packaging</span>
          </div>
        </div>

        {/* BENTO CARD 5: ESCROW & ZERO BUYER RISK (Col 12 / Lg 4) */}
        <div className="col-span-12 lg:col-span-4 bg-[#FED7AA] neo-box p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono-brutal text-xs font-black uppercase tracking-wider bg-white border border-black px-2 py-0.5">
              Reader Protection
            </span>
            <ShieldCheck className="w-5 h-5 text-black stroke-[2.5]" />
          </div>

          <div className="my-4">
            <h3 className="text-2xl font-black leading-tight">
              14-Day Condition Guarantee
            </h3>
            <p className="text-xs font-semibold text-zinc-800 mt-2 leading-relaxed">
              Your funds stay in escrow until you inspect the pages. If the condition doesn't match the listing, get an instant refund.
            </p>
          </div>

          <div className="flex items-center justify-between text-xs font-mono-brutal font-black bg-white border border-black px-3 py-2">
            <span>🛡️ Escrow Protected</span>
            <span className="underline cursor-pointer">Learn More →</span>
          </div>
        </div>

      </div>
    </section>
  );
}
