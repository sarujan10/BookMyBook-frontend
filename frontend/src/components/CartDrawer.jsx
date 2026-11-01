import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  ShoppingBag, 
  ArrowRight, 
  CheckCircle, 
  MapPin 
} from 'lucide-react';
import BookCover from './BookCover';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderRef, setOrderRef] = useState('7842');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    setOrderRef(String(Math.floor(1000 + Math.random() * 9000)));
    setOrderPlaced(true);
    setTimeout(() => {
      onClearCart();
      setOrderPlaced(false);
      onClose();
    }, 2800);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="w-full max-w-md bg-white border-l-3 border-black h-full flex flex-col justify-between shadow-neo-xl animate-in slide-in-from-right duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-neo-yellow border-b-3 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 stroke-[2.5]" />
            <h3 className="font-extrabold text-base uppercase tracking-tight font-display">
              Selected Campus Materials
            </h3>
            <span className="font-mono-brutal text-xs font-black bg-black text-white px-2 py-0.5 ml-1">
              {items.reduce((acc, it) => acc + it.quantity, 0)}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 bg-white border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        {orderPlaced ? (
          /* Confirmation Screen */
          <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-4 bg-[#F8F5EE]">
            <div className="w-20 h-20 bg-neo-mint border-3 border-black flex items-center justify-center shadow-neo">
              <CheckCircle className="w-10 h-10 stroke-[2.5] text-black" />
            </div>
            <h3 className="text-2xl font-black uppercase">Handover Requested!</h3>
            <p className="text-xs sm:text-sm font-semibold text-zinc-700 max-w-xs">
              The student seller has received your meetup request. Check the <strong>My Orders</strong> tab for live pickup scheduling.
            </p>
            <div className="font-mono-brutal text-xs font-black bg-white border-2 border-black p-3 w-full">
              REQUEST REF: #BMB-CAMPUS-{orderRef}
            </div>
          </div>
        ) : (
          <>
            {/* Campus Handover Note Strip */}
            <div className="bg-[#FFFDF5] border-b-2 border-black p-3 text-xs flex items-center gap-2 font-mono-brutal text-zinc-700">
              <MapPin className="w-4 h-4 text-red-600 flex-shrink-0" />
              <span>Campus Handover: Free in-person exchange (Library / Canteen). Pay via UPI on spot.</span>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                  <div className="w-16 h-16 bg-[#F8F5EE] border-2 border-black flex items-center justify-center">
                    <ShoppingBag className="w-8 h-8 text-zinc-400" />
                  </div>
                  <h4 className="font-black text-lg uppercase">Bag is currently empty</h4>
                  <p className="text-xs font-semibold text-zinc-600 max-w-xs">
                    Browse semester textbooks, handwritten notes, and free senior donations!
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-2 px-4 py-2 bg-neo-yellow neo-btn text-xs font-black uppercase"
                  >
                    Explore Materials
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div 
                    key={item.id}
                    className="bg-[#FDFBF7] border-2 border-black p-3 flex gap-3 relative shadow-neo-sm"
                  >
                    <BookCover
                      book={item}
                      alt={item.title}
                      className="w-16 h-22 object-cover border border-black bg-zinc-100 flex-shrink-0"
                    />

                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="font-black text-xs line-clamp-1 leading-snug">
                            {item.title}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-zinc-500 hover:text-red-600 p-0.5"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[11px] text-zinc-600 font-semibold truncate">by {item.author}</p>
                        <span className="text-[10px] font-mono-brutal font-bold bg-white border border-black px-1.5 py-0.2 inline-block mt-1">
                          {item.condition}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        {/* Quantity controls */}
                        <div className="flex items-center border border-black bg-white">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 flex items-center justify-center font-black hover:bg-zinc-200 border-r border-black"
                          >
                            -
                          </button>
                          <span className="w-7 text-center font-mono-brutal text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 flex items-center justify-center font-black hover:bg-zinc-200 border-l border-black"
                          >
                            +
                          </button>
                        </div>

                        <span className="font-mono-brutal font-black text-sm">
                          {item.price === 0 ? 'FREE' : `₹${item.price * item.quantity}`}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Bottom Summary Section */}
            {items.length > 0 && (
              <div className="border-t-3 border-black bg-white p-4 space-y-3">
                <div className="space-y-1.5 font-mono-brutal text-xs">
                  <div className="flex justify-between text-zinc-700">
                    <span>Total Estimated Amount:</span>
                    <span className="text-lg font-black text-black">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-zinc-500 text-[11px]">
                    <span>Campus Pickup / Handover:</span>
                    <span className="text-green-700 font-bold">FREE (₹0)</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full py-3.5 bg-neo-yellow neo-btn text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <span>Request Handover from Peers</span>
                  <ArrowRight className="w-4 h-4 stroke-[3]" />
                </button>

                <p className="text-[10px] font-mono-brutal text-center text-zinc-500">
                  Payment is made directly to peer upon inspecting pages at meetup.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
