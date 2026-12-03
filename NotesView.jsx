import React, { useState } from 'react';
import { 
  PenTool, 
  AlertCircle, 
  MapPin, 
  Building2, 
  GraduationCap
} from 'lucide-react';
import BookCover from './BookCover';

export default function NotesView({
  notes,
  searchQuery,
  onAddToCart,
  onOpenQuickView,
  onOpenContactSeller
}) {
  const [selectedDept, setSelectedDept] = useState('all');

  // Filter by department and global search query
  const filteredNotes = notes.filter((n) => {
    const matchesDept = selectedDept === 'all' || n.department === selectedDept;
    const q = (searchQuery || '').toLowerCase().trim();
    const matchesSearch = !q || (
      n.title.toLowerCase().includes(q) ||
      n.author.toLowerCase().includes(q) ||
      n.subject?.toLowerCase().includes(q) ||
      n.department.toLowerCase().includes(q)
    );
    return matchesDept && matchesSearch;
  });

  const departmentsList = ['all', ...new Set(notes.map(n => n.department))];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header Banner */}
      <div className="bg-[#FDE047] neo-box p-6 sm:p-8 space-y-3 relative overflow-hidden bg-dot-pattern">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-white text-xs font-mono-brutal font-black uppercase">
          <PenTool className="w-3.5 h-3.5 text-neo-yellow" />
          <span>Curated Academic Repository</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight leading-tight">
          Handwritten Study Notes & Topper Cheatsheets
        </h1>

        <p className="text-sm font-bold text-zinc-800 max-w-2xl leading-relaxed">
          Neatly compiled spiral copies with step-by-step solved university questions, circuit diagrams, and exam-night formula sheets.
        </p>

        {/* Department Quick Filter */}
        <div className="pt-2 flex flex-wrap gap-2">
          {departmentsList.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-3 py-1 text-xs font-black uppercase border-2 border-black transition-all ${
                selectedDept === dept 
                  ? 'bg-black text-white shadow-neo-sm' 
                  : 'bg-white hover:bg-zinc-100 text-black'
              }`}
            >
              {dept === 'all' ? 'All Departments' : dept}
            </button>
          ))}
        </div>
      </div>

      {/* Notes Grid or Empty State */}
      {filteredNotes.length === 0 ? (
        <div className="bg-white neo-box p-12 text-center space-y-4 my-8">
          <div className="w-16 h-16 bg-[#F8F5EE] border-2 border-black mx-auto flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-zinc-400" />
          </div>
          <h3 className="text-2xl font-black uppercase">No Handwritten Notes Found</h3>
          <p className="text-xs sm:text-sm font-medium text-zinc-600 max-w-md mx-auto">
            No notes matched your active department filter or search query. Try selecting "All Departments" or clearing the search text.
          </p>
          <button
            onClick={() => setSelectedDept('all')}
            className="px-6 py-3 bg-neo-yellow neo-btn text-xs font-black uppercase tracking-wider"
          >
            Show All Departments
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map((note) => (
            <div 
              key={note.id}
              className="bg-white neo-box neo-box-hover p-5 flex flex-col justify-between space-y-4"
            >
              <div>
                {/* Top Badges */}
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-brutal text-[10px] font-black uppercase bg-neo-yellow border border-black px-2 py-0.5">
                    {note.subject}
                  </span>
                  <span className="font-mono-brutal text-lg font-black">
                    {note.price === 0 ? 'FREE' : `₹${note.price}`}
                  </span>
                </div>

                {/* Cover thumbnail / Spiral preview */}
                <div 
                  onClick={() => onOpenQuickView(note)}
                  className="relative aspect-video w-full border-2 border-black overflow-hidden mb-3 cursor-pointer group"
                >
                  <BookCover
                    book={note}
                    alt={note.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute bottom-2 left-2 bg-black text-white text-[10px] font-mono-brutal font-bold px-2 py-0.5">
                    {note.pages} Handwritten Pages
                  </div>
                </div>

                {/* Title & Author */}
                <h3 
                  onClick={() => onOpenQuickView(note)}
                  className="font-black text-base line-clamp-2 leading-snug hover:underline cursor-pointer"
                >
                  {note.title}
                </h3>

                <div className="mt-2 text-xs font-semibold text-zinc-700 space-y-1">
                  <div className="flex items-center gap-1">
                    <PenTool className="w-3.5 h-3.5 text-zinc-600" />
                    <span>Topper: <strong className="text-black">{note.author}</strong></span>
                  </div>
                  <div className="flex items-center gap-1 text-zinc-600">
                    <Building2 className="w-3.5 h-3.5" />
                    <span className="truncate">{note.seller.college}</span>
                  </div>
                  <div className="flex items-center gap-1 text-zinc-600">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>{note.department} • {note.semester}</span>
                  </div>
                </div>

                {/* Handover Spot */}
                <div className="mt-3 p-2 bg-[#F8F5EE] border border-black text-[11px] font-mono-brutal text-zinc-700 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-red-600 flex-shrink-0" />
                  <span className="truncate">{note.pickupLocation}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t-2 border-black flex gap-2">
                <button
                  onClick={() => onOpenQuickView(note)}
                  className="flex-1 py-2 bg-[#F8F5EE] border-2 border-black font-bold text-xs uppercase hover:bg-black hover:text-white transition-colors"
                >
                  Specs
                </button>
                <button
                  onClick={() => onOpenContactSeller(note)}
                  className="flex-1 py-2 bg-white border-2 border-black font-bold text-xs uppercase hover:bg-neo-yellow transition-colors"
                >
                  Chat
                </button>
                <button
                  onClick={() => onAddToCart(note)}
                  className="flex-1 py-2 bg-neo-mint neo-btn text-xs font-black uppercase"
                >
                  Request
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
