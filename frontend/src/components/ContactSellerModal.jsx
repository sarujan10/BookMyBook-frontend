import React, { useState } from 'react';
import { 
  X, 
  Send, 
  MessageSquare, 
  MapPin, 
  Check 
} from 'lucide-react';

export default function ContactSellerModal({ 
  isOpen, 
  onClose, 
  book, 
  onSendMessage 
}) {
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  if (!isOpen || !book) return null;

  const PRESET_MESSAGES = [
    `Hi ${book.seller.name}, is "${book.title}" still available for handover near the Central Library?`,
    `Hello! Can we meet tomorrow at the campus canteen during the 1 PM lunch break?`,
    `Hi, are all the numerical solutions and pages intact in this copy?`,
    `Hey, would you be open to a 7-day borrow or swap with my semester notes?`
  ];

  const handleSend = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    if (onSendMessage) {
      onSendMessage(book, message);
    }
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setMessage('');
      onClose();
    }, 1600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="bg-white neo-box-lg w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-neo-yellow border-b-3 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 stroke-[2.5]" />
            <h3 className="font-extrabold text-base uppercase tracking-tight font-display">
              Send Peer Enquiry
            </h3>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 bg-white border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {sent ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-14 h-14 bg-neo-mint border-2 border-black mx-auto flex items-center justify-center shadow-neo-sm">
              <Check className="w-7 h-7 stroke-[3]" />
            </div>
            <h4 className="text-xl font-black uppercase">Enquiry Sent to {book.seller.name}!</h4>
            <p className="text-xs text-zinc-600 font-medium">
              You can view and continue this conversation thread anytime under the <strong>Messages</strong> tab.
            </p>
          </div>
        ) : (
          <div className="p-6 space-y-4">
            {/* Student & Book Context Box */}
            <div className="bg-[#F8F5EE] border-2 border-black p-3 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-black text-sm">{book.title}</h4>
                  <p className="text-xs text-zinc-600 font-semibold">
                    Seller: <strong className="text-black">{book.seller.name}</strong> ({book.seller.department})
                  </p>
                </div>
                <span className="font-mono-brutal font-black text-sm bg-neo-yellow border border-black px-1.5 py-0.5">
                  {book.price === 0 ? 'FREE' : `₹${book.price}`}
                </span>
              </div>

              <div className="text-[11px] font-mono-brutal text-zinc-600 flex items-center gap-1 pt-1 border-t border-black/20">
                <MapPin className="w-3 h-3 text-red-600 flex-shrink-0" />
                <span className="truncate">Handover Spot: {book.pickupLocation}</span>
              </div>
            </div>

            {/* Quick Preset Buttons */}
            <div>
              <label className="block text-[11px] font-mono-brutal font-black uppercase text-zinc-600 mb-1.5">
                Quick Prompts:
              </label>
              <div className="space-y-1.5">
                {PRESET_MESSAGES.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setMessage(preset)}
                    className="w-full text-left text-xs font-semibold p-2 bg-[#FFFDF5] border border-black hover:bg-neo-yellow transition-colors line-clamp-1"
                  >
                    "{preset}"
                  </button>
                ))}
              </div>
            </div>

            {/* Message Form */}
            <form onSubmit={handleSend} className="space-y-3 pt-1">
              <div>
                <label className="block text-[11px] font-mono-brutal font-black uppercase text-zinc-600 mb-1">
                  Your Message to Peer:
                </label>
                <textarea
                  rows="3"
                  required
                  placeholder="Type your message, preferred meetup time, or questions..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3 bg-[#F8F5EE] border-2 border-black text-xs font-semibold focus:outline-none focus:bg-white"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-neo-mint neo-btn text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 stroke-[2.5]" />
                <span>Send Enquiry to {book.seller.name}</span>
              </button>
            </form>

            <div className="text-[10px] font-mono-brutal text-zinc-500 text-center">
              ⚡ Safe Campus Exchange: Meet in broad daylight at common university spots (Library, Canteen, Department foyer).
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
