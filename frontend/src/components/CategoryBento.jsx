import React from 'react';
import { 
  Rocket, 
  Terminal, 
  TrendingUp, 
  Brain, 
  Flame, 
  Award, 
  Sparkles,
  ArrowUpRight 
} from 'lucide-react';
import { STUDENT_CATEGORIES } from '../data/booksData';

const ICON_MAP = {
  Sparkles: Sparkles,
  Rocket: Rocket,
  Terminal: Terminal,
  TrendingUp: TrendingUp,
  Brain: Brain,
  Flame: Flame,
  Award: Award
};

export default function CategoryBento({ selectedCategory, onSelectCategory }) {
  const handleCategoryClick = (catId) => {
    onSelectCategory(catId);
    const filterSection = document.getElementById('featured');
    if (filterSection) {
      filterSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="categories" className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b-3 border-black pb-4">
        <div>
          <div className="inline-block px-3 py-1 bg-black text-white text-xs font-mono-brutal font-bold uppercase tracking-wider mb-2">
            Curated Collections
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#121212]">
            Browse By Genre & Mood
          </h2>
        </div>
        <p className="text-sm font-semibold text-zinc-700 max-w-md">
          Explore specialized book collections hand-graded by fellow readers, collectors, and certified bookshops.
        </p>
      </div>

      {/* Bento Grid of Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {STUDENT_CATEGORIES.filter(c => c.id !== 'all').map((cat) => {
          const IconComponent = ICON_MAP[cat.icon] || Sparkles;
          const isSelected = selectedCategory === cat.id;

          return (
            <div
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className={`p-6 neo-box cursor-pointer relative group transition-all duration-150 ${cat.color} ${
                isSelected ? 'ring-4 ring-black -translate-y-1 shadow-neo-lg' : 'hover:-translate-y-1 hover:shadow-neo-lg'
              }`}
            >
              {/* Category Top Row */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-white border-2 border-black flex items-center justify-center shadow-neo-sm group-hover:rotate-6 transition-transform">
                  <IconComponent className="w-6 h-6 text-black stroke-[2.5]" />
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="font-mono-brutal text-xs font-black bg-white border border-black px-2 py-0.5">
                    {cat.count} Books
                  </span>
                  <div className="w-8 h-8 bg-black text-white flex items-center justify-center group-hover:bg-neo-yellow group-hover:text-black transition-colors border border-black">
                    <ArrowUpRight className="w-4 h-4 stroke-[3]" />
                  </div>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-black text-black group-hover:underline">
                {cat.name}
              </h3>
              
              <p className="text-xs font-bold text-zinc-800 mt-2 leading-relaxed">
                {cat.description}
              </p>

              {/* Active Pill Indicator */}
              {isSelected && (
                <div className="mt-4 pt-3 border-t-2 border-black flex items-center justify-between font-mono-brutal text-xs font-black">
                  <span>ACTIVE FILTER</span>
                  <span>✓</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
