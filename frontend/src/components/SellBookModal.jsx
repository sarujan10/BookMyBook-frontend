import React, { useState } from 'react';
import { 
  X, 
  PlusCircle, 
  Check,
  Globe
} from 'lucide-react';
import { STUDENT_CATEGORIES, DEPARTMENTS, SEMESTERS, CONDITIONS, LANGUAGES } from '../data/booksData';

export default function SellBookModal({ isOpen, onClose, onAddBook }) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: 'fiction',
    language: 'English',
    department: 'General Literature',
    semester: 'All Readers',
    subject: 'Fiction',
    listingType: 'Buy / Sell',
    price: '180',
    originalPrice: '499',
    condition: 'Like New',
    pickupLocation: 'Central Library Steps / Local Cafe',
    synopsis: 'Clean copy with crisp pages and intact spine. Ready for in-person handover.',
    pages: '320',
    coverImage: '/covers/neutral-placeholder.svg'
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const isAcademic = [
    'engineering-textbooks',
    'semester-notes',
    'handwritten-notes',
    'lab-manuals',
    'pyq-papers',
    'exam-prep'
  ].includes(formData.category);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleListingTypeChange = (type) => {
    setFormData(prev => ({
      ...prev,
      listingType: type,
      price: type === 'Free Donation' ? '0' : prev.price === '0' ? '150' : prev.price
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.author) return;

    const matchedCategory = STUDENT_CATEGORIES.find(c => c.id === formData.category);

    const newBook = {
      id: `book-item-${Date.now()}`,
      title: formData.title,
      author: formData.author,
      category: formData.category,
      categoryName: matchedCategory ? matchedCategory.name : 'Fiction & Literature',
      genre: matchedCategory ? matchedCategory.name : 'General Interest',
      language: formData.language || 'English',
      audience: isAcademic ? 'College & Students' : 'General Fiction & Non-Fiction',
      department: isAcademic ? formData.department : 'General Literature',
      semester: isAcademic ? formData.semester : 'All Readers',
      subject: formData.subject || 'General Reading',
      price: formData.listingType === 'Free Donation' ? 0 : parseFloat(formData.price) || 0,
      originalPrice: parseFloat(formData.originalPrice) || (parseFloat(formData.price || 0) * 2),
      condition: formData.condition,
      listingType: formData.listingType,
      badge: formData.listingType === 'Free Donation' ? 'Free Community Drop' : formData.listingType === 'Share / Borrow' ? '14-Day Borrow' : 'Community Listing',
      badgeColor: formData.listingType === 'Free Donation' ? 'bg-green-400 text-black' : formData.listingType === 'Share / Borrow' ? 'bg-blue-300 text-black' : 'bg-neo-yellow',
      coverImage: formData.coverImage,
      synopsis: formData.synopsis || 'Direct from local book lover. Inspected and ready for handover.',
      pages: parseInt(formData.pages) || 280,
      publisher: 'Reader Handover',
      publishedYear: 2024,
      isbn: `BMB-${Math.floor(100000 + Math.random() * 900000)}`,
      pickupLocation: formData.pickupLocation || 'Central Library Steps / Local Cafe',
      rating: 5.0,
      reviewsCount: 1,
      reviews: [
        { reader: 'Rahul Sharma (You)', rating: 5, comment: 'Verified pre-loved copy ready for immediate reader handover!', date: 'Just now' }
      ],
      recommendations: [],
      seller: {
        name: 'Rahul Sharma (You)',
        college: 'Campus & Community Reader',
        department: isAcademic ? formData.department : 'Fiction & Mindset Guild',
        rating: 5.0,
        completedTrades: 1,
        verifiedReader: true
      }
    };

    onAddBook(newBook);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  const PRESET_COVERS = [
    { label: 'Fiction Novel', url: '/covers/the-midnight-library.svg' },
    { label: 'Self-Growth & Habits', url: '/covers/atomic-habits.svg' },
    { label: 'Finance & Mindset', url: '/covers/psychology-of-money.svg' },
    { label: 'Manga & Comics', url: '/covers/attack-on-titan-vol1.svg' },
    { label: 'Children Illustrated', url: '/covers/the-blue-umbrella.svg' },
    { label: 'Engineering Textbook', url: '/covers/database-system-concepts.svg' },
    { label: 'Handwritten Notes', url: '/covers/operating-systems-notes.svg' },
    { label: 'Neutral Minimalist', url: '/covers/neutral-placeholder.svg' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="bg-white neo-box-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-neo-yellow border-b-3 border-black p-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <PlusCircle className="w-5 h-5 stroke-[2.5]" />
            <h3 className="font-extrabold text-base uppercase tracking-tight font-display">
              List a Book on BookMyBook
            </h3>
            <span className="text-[10px] font-mono-brutal font-black bg-black text-white px-1.5 py-0.5">
              0% COMMISSION
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 bg-white border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-14 h-14 bg-neo-mint border-2 border-black mx-auto flex items-center justify-center shadow-neo-sm">
              <Check className="w-7 h-7 stroke-[3]" />
            </div>
            <h4 className="text-xl font-black uppercase">Book Published to Marketplace!</h4>
            <p className="text-xs text-zinc-600 font-medium">
              Your listing is live for community readers and students. You will receive notifications when someone requests a handover.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            
            {/* Listing Type Buttons */}
            <div>
              <label className="block text-xs font-mono-brutal font-black uppercase text-zinc-700 mb-1.5">
                Listing Type:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'Buy / Sell', label: 'Sell for Cash', color: 'hover:bg-neo-yellow' },
                  { id: 'Share / Borrow', label: 'Peer Borrow Loan', color: 'hover:bg-[#BAE6FD]' },
                  { id: 'Free Donation', label: 'Free Giveaway (₹0)', color: 'hover:bg-green-300' },
                ].map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => handleListingTypeChange(type.id)}
                    className={`p-2 text-xs font-bold font-mono-brutal uppercase border-2 border-black transition-all ${
                      formData.listingType === type.id
                        ? 'bg-black text-white shadow-neo-sm'
                        : `bg-[#F8F5EE] ${type.color} text-black`
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Book Title & Author */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono-brutal font-black uppercase text-zinc-700 mb-1">
                  Book Title *
                </label>
                <input
                  type="text"
                  name="title"
                  required
                  placeholder="e.g. The Midnight Library, Atomic Habits..."
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full p-2.5 bg-[#F8F5EE] border-2 border-black text-xs font-semibold focus:outline-none focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-brutal font-black uppercase text-zinc-700 mb-1">
                  Author / Writer *
                </label>
                <input
                  type="text"
                  name="author"
                  required
                  placeholder="e.g. Matt Haig, James Clear..."
                  value={formData.author}
                  onChange={handleChange}
                  className="w-full p-2.5 bg-[#F8F5EE] border-2 border-black text-xs font-semibold focus:outline-none focus:bg-white"
                />
              </div>
            </div>

            {/* Category & Language */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono-brutal font-black uppercase text-zinc-700 mb-1">
                  Category & Genre *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full p-2.5 bg-[#F8F5EE] border-2 border-black text-xs font-bold cursor-pointer focus:outline-none"
                >
                  {STUDENT_CATEGORIES.filter(c => c.id !== 'all').map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono-brutal font-black uppercase text-zinc-700 mb-1 flex items-center gap-1">
                  <Globe className="w-3 h-3" />
                  <span>Language:</span>
                </label>
                <select
                  name="language"
                  value={formData.language}
                  onChange={handleChange}
                  className="w-full p-2.5 bg-[#F8F5EE] border-2 border-black text-xs font-bold cursor-pointer focus:outline-none"
                >
                  {LANGUAGES.filter(l => l !== 'All Languages').map(lang => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Conditional Academic Fields */}
            {isAcademic && (
              <div className="p-3 bg-[#FFFDF5] border-2 border-black space-y-3">
                <span className="text-[11px] font-mono-brutal font-black uppercase text-zinc-600 block">
                  🎓 Academic Syllabus Details (For Students):
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono-brutal font-bold text-zinc-600 mb-1">
                      Department:
                    </label>
                    <select
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      className="w-full p-2 bg-white border border-black text-xs font-semibold focus:outline-none"
                    >
                      {DEPARTMENTS.filter(d => d !== 'All Departments').map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono-brutal font-bold text-zinc-600 mb-1">
                      Semester:
                    </label>
                    <select
                      name="semester"
                      value={formData.semester}
                      onChange={handleChange}
                      className="w-full p-2 bg-white border border-black text-xs font-semibold focus:outline-none"
                    >
                      {SEMESTERS.filter(s => s !== 'All Semesters').map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Price & Condition */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-mono-brutal font-black uppercase text-zinc-700 mb-1">
                  Your Price (₹) *
                </label>
                <input
                  type="number"
                  name="price"
                  disabled={formData.listingType === 'Free Donation'}
                  placeholder="₹"
                  value={formData.listingType === 'Free Donation' ? '0' : formData.price}
                  onChange={handleChange}
                  className="w-full p-2.5 bg-[#F8F5EE] border-2 border-black text-xs font-mono-brutal font-black focus:outline-none focus:bg-white disabled:opacity-50"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-brutal font-black uppercase text-zinc-700 mb-1">
                  Original MRP (₹)
                </label>
                <input
                  type="number"
                  name="originalPrice"
                  placeholder="₹"
                  value={formData.originalPrice}
                  onChange={handleChange}
                  className="w-full p-2.5 bg-[#F8F5EE] border-2 border-black text-xs font-mono-brutal font-black focus:outline-none focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-brutal font-black uppercase text-zinc-700 mb-1">
                  Condition *
                </label>
                <select
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                  className="w-full p-2.5 bg-[#F8F5EE] border-2 border-black text-xs font-bold cursor-pointer focus:outline-none"
                >
                  {CONDITIONS.filter(c => c !== 'All Conditions').map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Handover Spot */}
            <div>
              <label className="block text-xs font-mono-brutal font-black uppercase text-zinc-700 mb-1">
                Preferred Handover / Meetup Location *
              </label>
              <input
                type="text"
                name="pickupLocation"
                placeholder="e.g. Central Library Steps, Connaught Place Cafe, Indiranagar Book Drop..."
                value={formData.pickupLocation}
                onChange={handleChange}
                className="w-full p-2.5 bg-[#F8F5EE] border-2 border-black text-xs font-semibold focus:outline-none focus:bg-white"
              />
            </div>

            {/* Cover Presets */}
            <div>
              <label className="block text-xs font-mono-brutal font-black uppercase text-zinc-700 mb-1.5">
                Cover Photo Style:
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {PRESET_COVERS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setFormData({ ...formData, coverImage: preset.url })}
                    className={`border-2 p-1 text-center transition-all ${
                      formData.coverImage === preset.url ? 'border-black bg-neo-yellow' : 'border-zinc-300 bg-white'
                    }`}
                  >
                    <img src={preset.url} alt={preset.label} className="h-10 w-full object-cover mb-1 border" />
                    <span className="text-[9px] font-mono-brutal font-bold block truncate">{preset.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Synopsis */}
            <div>
              <label className="block text-xs font-mono-brutal font-black uppercase text-zinc-700 mb-1">
                Description / Condition Notes:
              </label>
              <textarea
                name="synopsis"
                rows="2"
                placeholder="Mention page conditions, highlights, plot synopsis, or why you loved reading it..."
                value={formData.synopsis}
                onChange={handleChange}
                className="w-full p-2.5 bg-[#F8F5EE] border-2 border-black text-xs font-semibold focus:outline-none focus:bg-white"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 bg-neo-mint neo-btn text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <PlusCircle className="w-4 h-4 stroke-[2.5]" />
                <span>Publish Book Listing (₹0 Fee)</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
