import React from 'react';
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import BookCover from './BookCover';

export default function WishlistModal({
  isOpen,
  onClose,
  wishlist,
  onRemoveFromWishlist,
  onAddToCart,
  onAddAllToCart
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="bg-white neo-box-lg w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col justify-between animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-neo-pink text-white border-b-3 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 fill-white stroke-black" />
            <h3 className="font-extrabold text-base uppercase tracking-tight font-display">
              Saved Study Materials & Notes
            </h3>
            <span className="font-mono-brutal text-xs font-black bg-black text-white px-2 py-0.5 ml-1">
              {wishlist.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 bg-white text-black border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
            aria-label="Close wishlist"
          >
            <X className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-3">
          {wishlist.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-16 h-16 bg-[#F8F5EE] border-2 border-black mx-auto flex items-center justify-center">
                <Heart className="w-8 h-8 text-zinc-400" />
              </div>
              <h4 className="font-black text-lg uppercase">No saved materials yet</h4>
              <p className="text-xs font-semibold text-zinc-600 max-w-xs mx-auto">
                Tap the heart on any textbook, lab manual, or handwritten note to save it here for semester exams!
              </p>
            </div>
          ) : (
            wishlist.map((book) => (
              <div 
                key={book.id}
                className="bg-[#F8F5EE] border-2 border-black p-3.5 flex items-center justify-between gap-4 shadow-neo-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <BookCover
                    book={book}
                    alt={book.title}
                    className="w-14 h-18 object-cover border border-black bg-zinc-200 flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="font-mono-brutal text-[10px] font-bold uppercase text-zinc-500">
                      {book.department || book.categoryName}
                    </span>
                    <h4 className="font-black text-sm truncate leading-tight">
                      {book.title}
                    </h4>
                    <p className="text-xs text-zinc-600 font-medium">by {book.author}</p>
                    <div className="font-mono-brutal font-black text-sm mt-1">
                      {book.price === 0 ? 'FREE' : `₹${book.price}`}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => {
                      onAddToCart(book);
                    }}
                    className="px-3 py-2 bg-neo-yellow neo-btn text-xs font-black uppercase flex items-center gap-1.5"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Request</span>
                  </button>

                  <button
                    onClick={() => onRemoveFromWishlist(book.id)}
                    className="p-2 border-2 border-black bg-white hover:bg-red-500 hover:text-white transition-colors"
                    title="Remove from saved"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {wishlist.length > 0 && (
          <div className="border-t-3 border-black p-4 bg-white flex items-center justify-between gap-4">
            <span className="font-mono-brutal text-xs font-bold text-zinc-600">
              {wishlist.length} materials saved
            </span>
            <button
              onClick={() => {
                onAddAllToCart();
                onClose();
              }}
              className="px-5 py-2.5 bg-black text-white text-xs font-mono-brutal font-black uppercase hover:bg-zinc-800 transition-colors flex items-center gap-2"
            >
              <span>Request All For Handover</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
