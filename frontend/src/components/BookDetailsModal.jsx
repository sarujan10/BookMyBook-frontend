import React from 'react';
import { 
  X, 
  ShoppingBag, 
  Heart, 
  MapPin, 
  CheckCircle2, 
  MessageSquare, 
  Building2, 
  ShieldCheck, 
  RefreshCw, 
  HeartHandshake,
  Star,
  Globe,
  BookOpen
} from 'lucide-react';
import BookCover from './BookCover';

export default function BookDetailsModal({ 
  book, 
  isOpen, 
  onClose, 
  onAddToCart, 
  onToggleWishlist, 
  isWishlisted,
  onOpenContactSeller 
}) {
  if (!isOpen || !book) return null;

  const isFree = book.price === 0 || book.listingType === 'Free Donation';
  const isBorrow = book.listingType === 'Share / Borrow';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="bg-white neo-box-lg w-full max-w-4xl max-h-[92vh] overflow-y-auto relative animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="sticky top-0 bg-neo-yellow border-b-3 border-black p-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <span className="font-mono-brutal text-xs font-black uppercase bg-black text-white px-2 py-0.5">
              {book.listingType || 'Reader Listing'}
            </span>
            <span className="text-xs font-bold font-mono-brutal text-zinc-800">
              Ref: {book.id}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 bg-white border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
            
            {/* Left: Cover & Contributor Info */}
            <div className="md:col-span-5 space-y-4">
              <div className="relative border-3 border-black bg-zinc-100 overflow-hidden shadow-neo">
                <BookCover
                  book={book}
                  alt={book.title}
                  className="w-full h-80 object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-white border-2 border-black px-2.5 py-1 text-xs font-black font-mono-brutal uppercase">
                  Condition: {book.condition}
                </div>
              </div>

              {/* Reader / Student Contributor Box */}
              <div className="bg-[#F8F5EE] border-2 border-black p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono-brutal font-black uppercase text-zinc-500">Book Owner</span>
                  <div className="flex items-center gap-1 text-green-700 text-xs font-bold">
                    <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
                    <span>Verified Reader</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-black text-sm">{book.seller.name}</h4>
                  <p className="text-xs text-zinc-700 font-semibold mt-0.5 flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-zinc-600 flex-shrink-0" />
                    <span className="truncate">{book.seller.college}</span>
                  </p>
                  <p className="text-[11px] font-mono-brutal text-zinc-600 mt-0.5">
                    {book.seller.department}
                  </p>
                </div>

                <div className="pt-2 border-t border-black/20 flex items-center justify-between text-xs font-mono-brutal font-bold">
                  <span>Rating: {book.seller.rating} ★</span>
                  <span className="text-green-700">{book.seller.completedTrades} Completed Handovers</span>
                </div>
              </div>

              {/* Handover Spot Box */}
              <div className="bg-[#FFFDF5] border-2 border-black p-3 text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-black uppercase text-zinc-800">
                  <MapPin className="w-3.5 h-3.5 text-red-600" />
                  <span>Pickup / Meetup Point:</span>
                </div>
                <p className="font-semibold text-zinc-700 pl-5">
                  {book.pickupLocation}
                </p>
              </div>
            </div>

            {/* Right: Info, Synopsis & Actions */}
            <div className="md:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                {/* Category & Tags */}
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="bg-black text-white text-xs font-black font-mono-brutal uppercase px-2.5 py-0.5">
                    {book.categoryName}
                  </span>
                  {book.genre && (
                    <span className="bg-neo-yellow border border-black text-xs font-black font-mono-brutal uppercase px-2 py-0.5">
                      {book.genre}
                    </span>
                  )}
                  {book.language && (
                    <span className="bg-neo-mint border border-black text-xs font-black font-mono-brutal uppercase px-2 py-0.5 flex items-center gap-1">
                      <Globe className="w-3 h-3" />
                      <span>{book.language}</span>
                    </span>
                  )}
                </div>

                {/* Title & Author */}
                <h2 className="text-2xl sm:text-3xl font-black text-[#121212] leading-tight">
                  {book.title}
                </h2>
                
                <div className="flex items-center justify-between mt-1">
                  <p className="text-sm font-bold text-zinc-600">
                    Author: <span className="text-black underline font-extrabold">{book.author}</span>
                  </p>
                  
                  {book.rating && (
                    <div className="flex items-center gap-1 bg-amber-100 border border-amber-600 px-2 py-0.5 text-xs font-black font-mono-brutal">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-600" />
                      <span>{book.rating} ★ ({book.reviewsCount || 18} Reviews)</span>
                    </div>
                  )}
                </div>

                {/* Synopsis / Book Description */}
                <div className="mt-4">
                  <h4 className="text-xs font-mono-brutal font-black uppercase text-zinc-500 mb-1">
                    Book Synopsis & Details:
                  </h4>
                  <p className="text-sm text-zinc-700 leading-relaxed font-medium bg-[#FDFBF7] p-3 border-2 border-dashed border-black/30">
                    {book.synopsis}
                  </p>
                </div>

                {/* Specifications Grid */}
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t-2 border-black/10">
                  <div className="bg-[#F8F5EE] p-2 border border-black text-center">
                    <span className="text-[10px] font-mono-brutal font-bold text-zinc-500 block uppercase">Pages</span>
                    <span className="text-xs font-black">{book.pages}</span>
                  </div>
                  <div className="bg-[#F8F5EE] p-2 border border-black text-center">
                    <span className="text-[10px] font-mono-brutal font-bold text-zinc-500 block uppercase">Year / Edition</span>
                    <span className="text-xs font-black">{book.publishedYear}</span>
                  </div>
                  <div className="bg-[#F8F5EE] p-2 border border-black text-center">
                    <span className="text-[10px] font-mono-brutal font-bold text-zinc-500 block uppercase">Publisher</span>
                    <span className="text-xs font-black truncate block">{book.publisher}</span>
                  </div>
                  <div className="bg-[#F8F5EE] p-2 border border-black text-center">
                    <span className="text-[10px] font-mono-brutal font-bold text-zinc-500 block uppercase">Condition</span>
                    <span className="text-xs font-black">{book.condition}</span>
                  </div>
                </div>
              </div>

              {/* Price & Action Row */}
              <div className="pt-4 border-t-3 border-black">
                <div className="flex items-baseline justify-between mb-4">
                  <div>
                    <span className="text-3xl font-black font-mono-brutal text-black">
                      {isFree ? 'FREE (₹0)' : `₹${book.price}`}
                    </span>
                    {book.originalPrice > book.price && !isFree && (
                      <span className="text-base font-bold text-zinc-500 line-through ml-3">
                        ₹{book.originalPrice}
                      </span>
                    )}
                    {book.originalPrice > book.price && !isFree && (
                      <span className="text-xs font-black text-green-700 ml-2 font-mono-brutal">
                        Save ₹{book.originalPrice - book.price}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-mono-brutal font-bold text-zinc-700">
                    Handover in Person
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  {/* Action Button */}
                  <button
                    onClick={() => {
                      onAddToCart(book);
                      onClose();
                    }}
                    className="flex-1 py-3.5 bg-neo-yellow neo-btn text-xs uppercase tracking-wider font-black flex items-center justify-center gap-2"
                  >
                    {isFree ? (
                      <>
                        <HeartHandshake className="w-4 h-4 stroke-[2.5]" />
                        <span>Claim Free Book</span>
                      </>
                    ) : isBorrow ? (
                      <>
                        <RefreshCw className="w-4 h-4 stroke-[2.5]" />
                        <span>Request 14-Day Borrow</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4 stroke-[2.5]" />
                        <span>Request to Buy (₹{book.price})</span>
                      </>
                    )}
                  </button>

                  {/* Contact Seller Button */}
                  <button
                    onClick={() => {
                      onClose();
                      if (onOpenContactSeller) {
                        onOpenContactSeller(book);
                      }
                    }}
                    className="px-5 py-3.5 bg-white border-3 border-black font-mono-brutal text-xs font-black uppercase flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-colors shadow-neo-sm"
                  >
                    <MessageSquare className="w-4 h-4 stroke-[2.5]" />
                    <span>Chat with Owner</span>
                  </button>

                  {/* Wishlist Button */}
                  <button
                    onClick={() => onToggleWishlist(book)}
                    className={`p-3.5 border-3 border-black font-mono-brutal text-xs font-black uppercase flex items-center justify-center transition-colors ${
                      isWishlisted 
                        ? 'bg-neo-pink text-white shadow-neo-sm' 
                        : 'bg-white hover:bg-zinc-100 text-black shadow-neo-sm'
                    }`}
                    title="Save Material"
                  >
                    <Heart className={`w-4 h-4 stroke-[2.5] ${isWishlisted ? 'fill-white' : ''}`} />
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-center gap-2 text-[11px] font-mono-brutal font-bold text-zinc-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                  <span>Inspect pages in person on campus or cafe before cash/UPI payment.</span>
                </div>
              </div>

            </div>
          </div>

          {/* Section: Reader Reviews & Recommendations */}
          <div className="pt-6 border-t-3 border-black grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Reviews */}
            <div className="md:col-span-7 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-black text-sm uppercase flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  <span>Reader Reviews & Thoughts</span>
                </h4>
                <span className="text-xs font-mono-brutal font-bold text-zinc-500">
                  {book.reviews ? book.reviews.length : 1} verified review
                </span>
              </div>

              <div className="space-y-2">
                {book.reviews && book.reviews.length > 0 ? (
                  book.reviews.map((rev, idx) => (
                    <div key={idx} className="bg-[#FFFDF5] border-2 border-black p-3 space-y-1 text-xs">
                      <div className="flex items-center justify-between">
                        <strong className="font-black text-black">{rev.reader}</strong>
                        <span className="font-mono-brutal text-[10px] text-zinc-500">{rev.date}</span>
                      </div>
                      <div className="text-amber-600 font-mono-brutal text-[10px]">
                        {'★'.repeat(rev.rating)} ({rev.rating}.0/5.0)
                      </div>
                      <p className="text-zinc-700 italic">"{rev.comment}"</p>
                    </div>
                  ))
                ) : (
                  <div className="bg-[#FFFDF5] border-2 border-black p-3 text-xs text-zinc-600">
                    Be the first to leave a community review after reading this copy!
                  </div>
                )}
              </div>
            </div>

            {/* Recommendations */}
            <div className="md:col-span-5 space-y-3">
              <h4 className="font-black text-sm uppercase flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                <span>Readers Also Enjoyed:</span>
              </h4>

              <div className="space-y-1.5">
                {book.recommendations && book.recommendations.map((rec, i) => (
                  <div 
                    key={i}
                    className="p-2 bg-[#F8F5EE] border border-black font-bold text-xs flex items-center justify-between hover:bg-neo-yellow transition-colors"
                  >
                    <span>📖 {rec}</span>
                    <span className="text-[10px] font-mono-brutal uppercase text-zinc-500">Available</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
