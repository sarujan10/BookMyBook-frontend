import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  ShoppingBag, 
  Heart, 
  PlusCircle, 
  Menu, 
  X 
} from 'lucide-react';

export default function Navbar({ 
  cartCount, 
  wishlistCount, 
  onOpenCart, 
  onOpenWishlist, 
  onOpenSellModal, 
  onSearchChange,
  searchQuery
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F5EE]">
      {/* Top Brutalist Marquee Banner */}
      <div className="bg-neo-yellow border-b-3 border-black py-1.5 px-4 overflow-hidden select-none">
        <div className="animate-marquee whitespace-nowrap text-xs md:text-sm font-bold tracking-wider font-mono-brutal uppercase text-black flex items-center gap-8">
          <span>🎓 STUDENT-TO-STUDENT PEER MARKETPLACE: ZERO COMMISSION</span>
          <span>•</span>
          <span>📍 FREE CAMPUS HANDOVERS: CENTRAL LIBRARY, CANTEEN & HOSTEL GATES</span>
          <span>•</span>
          <span>📚 TOPPER HANDWRITTEN NOTES NOW AVAILABLE FOR ALL SEMESTERS</span>
          <span>•</span>
          <span>🛡️ DIRECT PEER UPI / CASH PAYMENTS ON SPOT</span>
          <span>•</span>
          <span>🎓 STUDENT-TO-STUDENT PEER MARKETPLACE: ZERO COMMISSION</span>
          <span>•</span>
          <span>📍 FREE CAMPUS HANDOVERS: CENTRAL LIBRARY, CANTEEN & HOSTEL GATES</span>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="border-b-3 border-black bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-20 gap-4">
          
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group focus:outline-none">
            <div className="w-12 h-12 bg-neo-yellow neo-box-sm flex items-center justify-center font-black text-2xl group-hover:-rotate-3 transition-transform">
              <BookOpen className="w-7 h-7 stroke-[2.5]" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-2xl tracking-tighter leading-none font-display">
                BOOK<span className="text-neo-pink">MY</span>BOOK
              </span>
              <span className="text-[10px] font-mono-brutal font-bold tracking-widest text-zinc-500 uppercase mt-0.5">
                Community Marketplace
              </span>
            </div>
          </a>

          {/* Quick Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search by title, author, ISBN..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full h-11 pl-11 pr-4 bg-[#F8F5EE] border-2 border-black rounded-none font-medium text-sm text-black placeholder:text-zinc-500 focus:outline-none focus:bg-white focus:shadow-neo transition-all"
              />
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-700 pointer-events-none" />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold bg-zinc-200 px-1.5 py-0.5 border border-black hover:bg-neo-yellow"
                >
                  ESC
                </button>
              )}
            </div>
          </div>

          {/* Desktop Navigation Links & Actions */}
          <div className="hidden lg:flex items-center gap-6">
            <a 
              href="#categories" 
              className="font-bold text-sm hover:text-neo-pink transition-colors underline-offset-4 hover:underline"
            >
              Categories
            </a>
            <a 
              href="#featured" 
              className="font-bold text-sm hover:text-neo-pink transition-colors underline-offset-4 hover:underline"
            >
              Featured Books
            </a>
            <a 
              href="#how-it-works" 
              className="font-bold text-sm hover:text-neo-pink transition-colors underline-offset-4 hover:underline"
            >
              How It Works
            </a>
          </div>

          {/* Right Action Icons & Buttons */}
          <div className="flex items-center gap-3">
            
            {/* Sell a Book Button */}
            <button
              onClick={onOpenSellModal}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-neo-mint neo-btn text-xs uppercase tracking-wider font-extrabold text-black"
            >
              <PlusCircle className="w-4 h-4 stroke-[2.5]" />
              <span>Sell a Book</span>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2.5 bg-white border-2 border-black hover:bg-neo-pink hover:text-white transition-colors"
              title="Saved Books"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5 stroke-[2.5]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-neo-pink text-white text-[11px] font-black w-5 h-5 border-2 border-black flex items-center justify-center rounded-none shadow-neo-sm">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 bg-neo-yellow border-2 border-black hover:bg-[#FFE500] hover:shadow-neo transition-all"
              title="Shopping Cart"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5 stroke-[2.5]" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-[11px] font-black w-5 h-5 border-2 border-white flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border-2 border-black bg-white lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-3 pt-1">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search books, authors, genres..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full h-10 pl-10 pr-4 bg-[#F8F5EE] border-2 border-black font-medium text-sm focus:outline-none focus:bg-white"
            />
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-700" />
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t-2 border-black py-4 bg-white space-y-3">
            <div className="flex flex-col gap-2 font-bold text-sm">
              <a 
                href="#categories" 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 hover:bg-neo-yellow border-2 border-transparent hover:border-black transition-all"
              >
                📚 Browse Categories
              </a>
              <a 
                href="#featured" 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 hover:bg-neo-pink hover:text-white border-2 border-transparent hover:border-black transition-all"
              >
                🔥 Featured Books
              </a>
              <a 
                href="#how-it-works" 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 hover:bg-neo-mint border-2 border-transparent hover:border-black transition-all"
              >
                💡 How Marketplace Works
              </a>
            </div>

            <div className="pt-2 border-t-2 border-black">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSellModal();
                }}
                className="w-full py-2.5 bg-neo-mint neo-btn text-xs font-black uppercase flex items-center justify-center gap-2"
              >
                <PlusCircle className="w-4 h-4" />
                List Your Book for Sale
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
