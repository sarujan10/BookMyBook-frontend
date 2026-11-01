import React, { useState } from 'react';
import { 
  Search, 
  RotateCcw, 
  ArrowUpDown, 
  Filter, 
  GraduationCap, 
  Building2, 
  Layers,
  Globe,
  Users
} from 'lucide-react';
import { 
  STUDENT_CATEGORIES, 
  DEPARTMENTS, 
  SEMESTERS, 
  CONDITIONS, 
  LISTING_TYPES,
  LANGUAGES,
  READER_AUDIENCES
} from '../data/booksData';

export default function BookFilterBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  selectedLanguage = 'All Languages',
  onSelectLanguage,
  selectedAudience = 'All Readers',
  onSelectAudience,
  selectedDepartment,
  onSelectDepartment,
  selectedSemester,
  onSelectSemester,
  selectedCondition,
  onSelectCondition,
  selectedListingType,
  onSelectListingType,
  maxPrice,
  onMaxPriceChange,
  sortBy,
  onSortChange,
  onResetFilters,
  totalResults,
  isFiltered
}) {
  const [showAcademicFilters, setShowAcademicFilters] = useState(() => {
    return selectedCategory === 'engineering-textbooks' || 
           selectedCategory === 'semester-notes' || 
           selectedCategory === 'handwritten-notes' || 
           selectedCategory === 'lab-manuals' || 
           selectedCategory === 'pyq-papers';
  });

  return (
    <div className="bg-white neo-box p-4 sm:p-6 mb-8 space-y-4">
      
      {/* Top Search & Primary Sort Controls */}
      <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between pb-4 border-b-2 border-black">
        {/* Search */}
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search novels, authors, manga, academic subjects, notes..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full h-11 pl-10 pr-4 bg-[#F8F5EE] border-2 border-black font-semibold text-xs focus:outline-none focus:bg-white focus:shadow-neo transition-all"
          />
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-600" />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold bg-zinc-200 hover:bg-neo-yellow px-1.5 py-0.5 border border-black"
            >
              Clear
            </button>
          )}
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2">
          <span className="font-mono-brutal text-xs font-bold uppercase text-zinc-700 whitespace-nowrap flex items-center gap-1">
            <ArrowUpDown className="w-3.5 h-3.5" />
            Sort:
          </span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="h-11 px-3 bg-[#F8F5EE] border-2 border-black font-bold text-xs uppercase cursor-pointer focus:outline-none"
          >
            <option value="featured">⭐ Featured Reads</option>
            <option value="price-low">💵 Price: Low to High (₹)</option>
            <option value="price-high">💎 Price: High to Low (₹)</option>
            <option value="rating">🔥 Highest Reader Rating</option>
          </select>
        </div>

        {/* Price Slider in ₹ */}
        <div className="flex items-center gap-3 bg-[#F8F5EE] px-3 py-2 border-2 border-black">
          <span className="font-mono-brutal text-xs font-bold uppercase whitespace-nowrap">
            Max: <span className="font-black text-black">₹{maxPrice}</span>
          </span>
          <input
            type="range"
            min="0"
            max="1500"
            step="50"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
            className="w-24 sm:w-28 accent-black cursor-pointer"
          />
        </div>

        {/* Reset button */}
        {isFiltered && (
          <button
            onClick={onResetFilters}
            className="h-11 px-4 bg-neo-pink text-white font-mono-brutal text-xs font-black uppercase flex items-center justify-center gap-1.5 border-2 border-black shadow-neo-sm hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
            title="Reset all filters"
          >
            <RotateCcw className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Category / Genre Selector */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-mono-brutal font-black uppercase tracking-wider text-black flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5" />
            <span>Book Category & Genre:</span>
          </label>
          <span className="font-mono-brutal text-xs font-bold text-zinc-600">
            {totalResults} items available
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {STUDENT_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-bold font-mono-brutal uppercase transition-all border-2 border-black ${
                  isSelected
                    ? 'bg-black text-white shadow-neo-sm -translate-y-0.5'
                    : 'bg-[#F8F5EE] hover:bg-neo-yellow text-black'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Secondary Multi-Filter Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-2 border-t border-black/20">
        
        {/* Language Filter */}
        <div>
          <label className="block text-[11px] font-mono-brutal font-black uppercase text-zinc-600 mb-1 flex items-center gap-1">
            <Globe className="w-3 h-3 text-zinc-600" />
            <span>Language:</span>
          </label>
          <select
            value={selectedLanguage}
            onChange={(e) => onSelectLanguage && onSelectLanguage(e.target.value)}
            className="w-full h-10 px-3 bg-[#F8F5EE] border-2 border-black font-semibold text-xs cursor-pointer focus:outline-none"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
        </div>

        {/* Reader Audience */}
        <div>
          <label className="block text-[11px] font-mono-brutal font-black uppercase text-zinc-600 mb-1 flex items-center gap-1">
            <Users className="w-3 h-3 text-zinc-600" />
            <span>Reader Group:</span>
          </label>
          <select
            value={selectedAudience}
            onChange={(e) => onSelectAudience && onSelectAudience(e.target.value)}
            className="w-full h-10 px-3 bg-[#F8F5EE] border-2 border-black font-semibold text-xs cursor-pointer focus:outline-none"
          >
            {READER_AUDIENCES.map((aud) => (
              <option key={aud} value={aud}>{aud}</option>
            ))}
          </select>
        </div>

        {/* Condition Filter */}
        <div>
          <label className="block text-[11px] font-mono-brutal font-black uppercase text-zinc-600 mb-1">
            Condition:
          </label>
          <select
            value={selectedCondition}
            onChange={(e) => onSelectCondition(e.target.value)}
            className="w-full h-10 px-3 bg-[#F8F5EE] border-2 border-black font-semibold text-xs cursor-pointer focus:outline-none"
          >
            {CONDITIONS.map((cond) => (
              <option key={cond} value={cond}>{cond}</option>
            ))}
          </select>
        </div>

        {/* Listing Type Filter */}
        <div>
          <label className="block text-[11px] font-mono-brutal font-black uppercase text-zinc-600 mb-1">
            Type:
          </label>
          <select
            value={selectedListingType}
            onChange={(e) => onSelectListingType(e.target.value)}
            className="w-full h-10 px-3 bg-[#F8F5EE] border-2 border-black font-semibold text-xs cursor-pointer focus:outline-none"
          >
            {LISTING_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </div>

      {/* College Specific Filters Toggle */}
      <div className="pt-2 border-t border-black/10">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setShowAcademicFilters(!showAcademicFilters)}
            className="text-[11px] font-mono-brutal font-black uppercase underline flex items-center gap-1 hover:text-neo-pink"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>{showAcademicFilters ? 'Hide College Department & Semester Filters' : 'Filter by College Department & Semester'}</span>
          </button>
        </div>

        {showAcademicFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 animate-in fade-in">
            <div>
              <label className="block text-[11px] font-mono-brutal font-black uppercase text-zinc-600 mb-1 flex items-center gap-1">
                <Building2 className="w-3 h-3 text-zinc-600" />
                <span>Department:</span>
              </label>
              <select
                value={selectedDepartment}
                onChange={(e) => onSelectDepartment(e.target.value)}
                className="w-full h-10 px-3 bg-[#F8F5EE] border-2 border-black font-semibold text-xs cursor-pointer focus:outline-none"
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-mono-brutal font-black uppercase text-zinc-600 mb-1 flex items-center gap-1">
                <Layers className="w-3 h-3 text-zinc-600" />
                <span>Semester:</span>
              </label>
              <select
                value={selectedSemester}
                onChange={(e) => onSelectSemester(e.target.value)}
                className="w-full h-10 px-3 bg-[#F8F5EE] border-2 border-black font-semibold text-xs cursor-pointer focus:outline-none"
              >
                {SEMESTERS.map((sem) => (
                  <option key={sem} value={sem}>{sem}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
