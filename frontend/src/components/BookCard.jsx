import React, { useState } from 'react';
import { 
  Heart, 
  Eye, 
  MessageSquare, 
  ShoppingBag, 
  Check, 
  MapPin, 
  RefreshCw,
  HeartHandshake
} from 'lucide-react';
import BookCover from './BookCover';

export default function BookCard({ 
  book, 
  onAddToCart, 
  onToggleWishlist, 
  isWishlisted,
  onOpenQuickView,
  onOpenContactSeller 
}) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAction = (e) => {
    e.stopPropagation();
    onAddToCart(book);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    onToggleWishlist(book);
  };

  const handleContact = (e) => {
    e.stopPropagation();
    if (onOpenContactSeller) {
      onOpenContactSeller(book);
    }
  };

  // Determine listing type styling
  const getListingTypeBadge = () => {
    if (book.listingType === 'Free Donation' || book.price === 0) {
      return {
        label: 'FREE DONATION',
        className: 'bg-green-400 text-black',
        actionLabel: 'Claim Free',
        icon: HeartHandshake
      };
    }
    if (book.listingType === 'Share / Borrow') {
      return {
        label: 'SHARE / BORROW',
        className: 'bg-blue-300 text-black',
        actionLabel: 'Borrow',
        icon: RefreshCw
      };
    }
    return {
      label: 'BUY / SELL',
      className: 'bg-neo-yellow text-black',
      actionLabel: `Buy Now (₹${book.price})`,
      icon: ShoppingBag
    };
  };

  const listingInfo = getListingTypeBadge();
  const ActionIcon = listingInfo.icon;

  return (
    <div 
      onClick={() => onOpenQuickView(book)}
      className="bg-white neo-box neo-box-hover flex flex-col justify-between p-4 cursor-pointer group relative select-none"
    >
      <div>
        {/* Cover Image & Badges */}
        <div className="relative aspect-[3/4] w-full overflow-hidden border-2 border-black bg-zinc-100 mb-3.5">
          <BookCover
            book={book}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />

          {/* Top Left: Listing Type Badge */}
          <div className={`absolute top-2 left-2 px-2 py-0.5 border border-black text-[10px] font-black uppercase font-mono-brutal shadow-neo-sm ${listingInfo.className}`}>
            {listingInfo.label}
          </div>

          {/* Condition Pill Bottom Left */}
          <div className="absolute bottom-2 left-2 bg-white/95 border border-black px-2 py-0.5 text-[10px] font-black uppercase font-mono-brutal">
            {book.condition}
          </div>

          {/* Wishlist Heart Button */}
          <button
            onClick={handleWishlist}
            className={`absolute top-2 right-2 p-1.5 border-2 border-black transition-colors ${
              isWishlisted 
                ? 'bg-neo-pink text-white shadow-neo-sm' 
                : 'bg-white hover:bg-neo-yellow text-black'
            }`}
            title={isWishlisted ? 'Remove from Saved' : 'Save Material'}
            aria-label="Wishlist toggle"
          >
            <Heart className={`w-4 h-4 stroke-[2.5] ${isWishlisted ? 'fill-white' : ''}`} />
          </button>
        </div>

        {/* Category & Language Tags */}
        <div className="flex items-center justify-between text-xs mb-1.5 gap-1">
          <span className="font-mono-brutal text-[10px] font-bold text-zinc-700 uppercase truncate max-w-[150px] bg-[#F8F5EE] border border-black/40 px-1.5 py-0.5">
            {book.categoryName || book.genre}
          </span>
          <div className="flex items-center gap-1 font-mono-brutal text-[10px] font-black">
            {book.language && (
              <span className="bg-white border border-black px-1 py-0.2">
                {book.language.slice(0, 3).toUpperCase()}
              </span>
            )}
            {book.rating && (
              <span className="text-amber-700 flex items-center gap-0.5 bg-amber-100 border border-amber-500 px-1 py-0.2">
                ★ {book.rating}
              </span>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-black text-sm leading-snug line-clamp-2 text-[#121212] group-hover:underline">
          {book.title}
        </h3>
        
        {/* Author / Contributor */}
        <p className="text-xs font-semibold text-zinc-600 mt-1 line-clamp-1">
          by {book.author}
        </p>

        {/* Pickup spot */}
        <div className="mt-2 text-[11px] font-mono-brutal text-zinc-700 flex items-center gap-1 bg-[#F8F5EE] p-1.5 border border-black/30">
          <MapPin className="w-3 h-3 text-red-600 flex-shrink-0" />
          <span className="truncate">{book.pickupLocation}</span>
        </div>
      </div>

      {/* Pricing & Actions */}
      <div className="pt-3 mt-3 border-t-2 border-black">
        {/* Price Row */}
        <div className="flex items-baseline justify-between mb-3">
          <div className="flex items-baseline gap-2">
            <span className="font-mono-brutal text-xl font-black text-black">
              {book.price === 0 ? 'FREE' : `₹${book.price}`}
            </span>
            {book.originalPrice > book.price && book.price > 0 && (
              <span className="text-xs font-bold text-zinc-500 line-through">
                ₹{book.originalPrice}
              </span>
            )}
          </div>

          <span className="font-mono-brutal text-[10px] font-bold text-zinc-600 truncate max-w-[110px]">
            {book.seller.name}
          </span>
        </div>

        {/* Buttons Grid */}
        <div className="grid grid-cols-2 gap-2 mb-2">
          {/* View Details Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenQuickView(book);
            }}
            className="py-1.5 bg-[#F8F5EE] border-2 border-black font-bold text-xs uppercase hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-1"
          >
            <Eye className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>View Details</span>
          </button>

          {/* Contact Seller Button */}
          <button
            onClick={handleContact}
            className="py-1.5 bg-white border-2 border-black font-bold text-xs uppercase hover:bg-neo-yellow transition-colors flex items-center justify-center gap-1"
          >
            <MessageSquare className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Contact</span>
          </button>
        </div>

        {/* Action Button (Buy / Borrow / Claim Free) */}
        <button
          onClick={handleAction}
          className={`w-full py-2 border-2 border-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
            justAdded 
              ? 'bg-green-500 text-white shadow-neo-sm' 
              : 'bg-neo-yellow hover:bg-[#FFE500] text-black shadow-neo-sm hover:shadow-neo active:shadow-none'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>Requested!</span>
            </>
          ) : (
            <>
              <ActionIcon className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>{listingInfo.actionLabel}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
