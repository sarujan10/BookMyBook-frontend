import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { getCoverImageForBook } from '../utils/bookCovers';

export default function BookCover({ 
  book, 
  alt, 
  className = 'w-full h-full object-cover', 
  imgClassName = '',
  loading = 'lazy' 
}) {
  const [failedUrl, setFailedUrl] = useState(null);

  const coverUrl = getCoverImageForBook(book);
  const hasError = failedUrl === coverUrl;

  // If cover image explicitly failed to load or is missing, show an attractive Neo-Brutalist fallback
  if (hasError || !coverUrl) {
    return (
      <div className={`relative w-full h-full bg-[#FFFDF8] text-[#121212] p-4 flex flex-col justify-between border-2 border-black overflow-hidden select-none bg-dot-pattern ${className}`}>
        {/* Left Book Spine 3D Highlight */}
        <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/20 via-black/5 to-transparent border-r border-black/30" />
        
        {/* Top Category Tag */}
        <div className="pl-2">
          <span className="font-mono-brutal text-[9px] font-black uppercase tracking-wider bg-neo-yellow text-black px-2 py-0.5 border border-black inline-block truncate max-w-full shadow-neo-sm">
            {book?.categoryName || book?.category || 'Standard Edition'}
          </span>
        </div>

        {/* Center Title & Category Icon */}
        <div className="pl-2 py-2 flex flex-col items-center text-center">
          <div className="w-10 h-10 bg-neo-yellow border-2 border-black flex items-center justify-center mb-2 shadow-neo-sm">
            <BookOpen className="w-5 h-5 text-black stroke-[2.5]" />
          </div>
          <h4 className="font-black text-xs sm:text-sm uppercase tracking-tight text-[#121212] line-clamp-3 leading-snug">
            {book?.title || 'Untitled Book'}
          </h4>
        </div>

        {/* Bottom Author & Verified Stamp */}
        <div className="pl-2 pt-2 border-t-2 border-black flex items-center justify-between">
          <p className="font-mono-brutal text-[10px] text-zinc-700 font-bold truncate max-w-[130px]">
            {book?.author ? `by ${book.author}` : 'BookMyBook'}
          </p>
          <span className="text-[8px] font-mono-brutal bg-black text-white px-1.5 py-0.5 uppercase tracking-wider font-black">
            VERIFIED
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={coverUrl}
      alt={alt || book?.title || 'Book cover'}
      className={`${className} ${imgClassName}`}
      loading={loading}
      onError={() => setFailedUrl(coverUrl)}
    />
  );
}
