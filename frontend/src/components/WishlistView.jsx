import React from 'react';
import { 
  Heart, 
  ShoppingBag, 
  Trash2, 
  MapPin 
} from 'lucide-react';
import BookCover from './BookCover';

export default function WishlistView({
  wishlist,
  onRemoveFromWishlist,
  onAddToCart,
  onAddAllToCart,
  onOpenQuickView,
  onOpenContactSeller,
  onSelectTab
}) {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b-3 border-black pb-4 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-neo-pink text-white border-2 border-black text-xs font-mono-brutal font-black uppercase mb-1 shadow-neo-sm">
            <Heart className="w-3.5 h-3.5 fill-white stroke-black" />
            <span>Saved Academic Materials</span>
          </div>
          <h2 className="text-3xl font-black uppercase tracking-tight">
            My Exam Wishlist ({wishlist.length})
          </h2>
        </div>

        {wishlist.length > 0 && (
          <button
            onClick={onAddAllToCart}
            className="px-5 py-2.5 bg-neo-yellow neo-btn text-xs font-black uppercase tracking-wider flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4 stroke-[2.5]" />
            <span>Request All for Handover</span>
          </button>
        )}
      </div>

      {/* Wishlist Items Grid or Empty State */}
      {wishlist.length === 0 ? (
        <div className="bg-white neo-box p-12 text-center space-y-4 my-8">
          <div className="w-16 h-16 bg-[#F8F5EE] border-2 border-black mx-auto flex items-center justify-center">
            <Heart className="w-8 h-8 text-zinc-400" />
          </div>
          <h3 className="text-2xl font-black uppercase">No Saved Materials Yet</h3>
          <p className="text-xs sm:text-sm font-medium text-zinc-600 max-w-md mx-auto">
            You haven't pinned any textbooks or notes. Tap the heart on any material card to save it for quick semester access.
          </p>
          <button
            onClick={() => onSelectTab('buy')}
            className="px-6 py-3 bg-neo-yellow neo-btn text-xs font-black uppercase tracking-wider"
          >
            Explore Campus Catalog
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="bg-white neo-box p-5 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono-brutal text-[10px] font-black uppercase bg-[#F8F5EE] border border-black px-2 py-0.5">
                    {item.department || item.categoryName}
                  </span>
                  <button
                    onClick={() => onRemoveFromWishlist(item.id)}
                    className="p-1 border border-black bg-white hover:bg-red-500 hover:text-white transition-colors"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div 
                  onClick={() => onOpenQuickView(item)}
                  className="relative aspect-video w-full border-2 border-black overflow-hidden mb-3 cursor-pointer group"
                >
                  <BookCover
                    book={item}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute bottom-2 left-2 bg-white/95 border border-black text-[10px] font-mono-brutal font-black px-1.5 py-0.2">
                    {item.condition}
                  </div>
                </div>

                <h3 
                  onClick={() => onOpenQuickView(item)}
                  className="font-black text-base line-clamp-2 leading-snug hover:underline cursor-pointer"
                >
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-600 font-semibold mt-1">by {item.author}</p>

                <div className="mt-2 text-[11px] font-mono-brutal text-zinc-700 flex items-center gap-1 bg-[#F8F5EE] p-1.5 border border-black/30">
                  <MapPin className="w-3 h-3 text-red-600 flex-shrink-0" />
                  <span className="truncate">{item.pickupLocation}</span>
                </div>
              </div>

              <div className="pt-3 border-t-2 border-black flex items-center justify-between gap-2">
                <span className="font-mono-brutal text-lg font-black">
                  {item.price === 0 ? 'FREE' : `₹${item.price}`}
                </span>

                <div className="flex gap-2">
                  <button
                    onClick={() => onOpenContactSeller(item)}
                    className="px-3 py-2 bg-white border-2 border-black font-bold text-xs uppercase hover:bg-neo-yellow"
                  >
                    Chat
                  </button>
                  <button
                    onClick={() => onAddToCart(item)}
                    className="px-4 py-2 bg-neo-yellow neo-btn text-xs font-black uppercase flex items-center gap-1.5"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Request</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
