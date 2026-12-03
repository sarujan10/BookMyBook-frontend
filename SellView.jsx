import React, { useState } from 'react';
import { 
  PlusCircle, 
  Sparkles, 
  Check, 
  MapPin, 
  Tag
} from 'lucide-react';
import { 
  STUDENT_CATEGORIES, 
  DEPARTMENTS, 
  SEMESTERS, 
  CONDITIONS,
  LANGUAGES 
} from '../data/booksData';

export default function SellView({ onAddBook, userListings, onSelectTab }) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: 'fiction',
    language: 'English',
    department: 'General Literature',
    semester: 'All Readers',
    subject: 'Fiction',
    listingType: 'Buy / Sell',
    price: '250',
    originalPrice: '750',
    condition: 'Good Condition',
    pickupLocation: 'Campus Central Library Steps',
    synopsis: 'All pages intact. Clean copy with light pencil annotations in unit 2.',
    pages: '450',
    coverImage: '/covers/neutral-placeholder.svg'
  });

  const [submitted, setSubmitted] = useState(false);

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
      id: `student-item-${Date.now()}`,
      title: formData.title,
      author: formData.author,
      category: formData.category,
      categoryName: matchedCategory ? matchedCategory.name : 'Engineering Textbooks',
      department: formData.department,
      semester: formData.semester,
      year: formData.semester.includes('1') || formData.semester.includes('2') ? '1st Year' :
            formData.semester.includes('3') || formData.semester.includes('4') ? '2nd Year' :
            formData.semester.includes('5') || formData.semester.includes('6') ? '3rd Year' : '4th Year',
      subject: formData.subject || 'General Reading',
      language: formData.language || 'English',
      rating: 5.0,
      reviewsCount: 1,
      price: formData.listingType === 'Free Donation' ? 0 : parseFloat(formData.price) || 0,
      originalPrice: parseFloat(formData.originalPrice) || (parseFloat(formData.price || 0) * 2),
      condition: formData.condition,
      listingType: formData.listingType,
      badge: formData.listingType === 'Free Donation' ? 'Free Give-Away' : 'Community Listing',
      badgeColor: formData.listingType === 'Free Donation' ? 'bg-green-400 text-black' : 'bg-neo-yellow',
      coverImage: formData.coverImage,
      synopsis: formData.synopsis || 'Direct from book lover. Inspected and ready for handover.',
      pages: parseInt(formData.pages) || 300,
      publisher: 'Student Direct Handover',
      publishedYear: 2024,
      isbn: `STU-${Math.floor(100000 + Math.random() * 900000)}`,
      pickupLocation: formData.pickupLocation || 'Campus Central Library Steps',
      seller: {
        name: 'Rahul Sharma (You)',
        college: 'Campus Tech Institute',
        department: 'CSE - 3rd Year',
        rating: 5.0,
        completedTrades: 1,
        verifiedStudent: true
      }
    };

    onAddBook(newBook);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData(prev => ({ ...prev, title: '', author: '', synopsis: '' }));
    }, 2500);
  };

  const PRESET_COVERS = [
    { label: 'Engineering Blue', url: '/covers/database-system-concepts.svg' },
    { label: 'Handwritten Spiral', url: '/covers/operating-systems-notes.svg' },
    { label: 'Lab Manual Green', url: '/covers/dsa-cpp-lab-manual.svg' },
    { label: 'Calculus / Maths', url: '/covers/higher-engineering-mathematics.svg' },
    { label: 'Fiction Novel', url: '/covers/the-midnight-library.svg' },
    { label: 'Manga & Comics', url: '/covers/attack-on-titan-vol1.svg' },
    { label: 'Neutral Minimalist', url: '/covers/neutral-placeholder.svg' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header Banner */}
      <div className="bg-neo-mint neo-box p-6 sm:p-8 space-y-3 relative overflow-hidden bg-dot-pattern">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-white text-xs font-mono-brutal font-black uppercase">
          <PlusCircle className="w-3.5 h-3.5 text-neo-mint" />
          <span>Seller Hub (0% Commission)</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight leading-tight">
          List Your Textbooks & Semester Notes
        </h1>

        <p className="text-sm font-bold text-zinc-800 max-w-2xl leading-relaxed">
          Help junior peers, declutter your hostel desk, and earn cash for your next semester. All listings are free of charge with in-person campus handovers.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono-brutal font-bold">
          <span className="bg-white border-2 border-black px-2.5 py-1">
            ⚡ 100% Student Payout
          </span>
          <span className="bg-neo-yellow border-2 border-black px-2.5 py-1">
            📍 Handover at Library / Canteen
          </span>
          <span className="bg-white border-2 border-black px-2.5 py-1">
            🌿 Circular Campus Ecology
          </span>
        </div>
      </div>

      {/* Main Grid: Form + Live Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Form Column (7 cols) */}
        <div className="lg:col-span-7 bg-white neo-box p-6 sm:p-8">
          <div className="border-b-2 border-black pb-3 mb-5 flex items-center justify-between">
            <h3 className="text-xl font-black uppercase">Listing Details Form</h3>
            <span className="text-[10px] font-mono-brutal font-black uppercase bg-[#F8F5EE] border border-black px-2 py-0.5">
              STEP 1 OF 1
            </span>
          </div>

          {submitted ? (
            <div className="p-8 text-center space-y-3 bg-[#F8F5EE] border-2 border-black">
              <div className="w-14 h-14 bg-neo-mint border-2 border-black mx-auto flex items-center justify-center shadow-neo-sm">
                <Check className="w-7 h-7 stroke-[3]" />
              </div>
              <h4 className="text-xl font-black uppercase">Material Listed Successfully!</h4>
              <p className="text-xs text-zinc-600 font-medium max-w-xs mx-auto">
                Your book has been published to the campus catalog. Juniors can now send handover requests.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-3 px-4 py-2 bg-neo-yellow neo-btn text-xs font-black uppercase"
              >
                List Another Item
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Listing Purpose */}
              <div>
                <label className="block text-xs font-mono-brutal font-bold uppercase mb-1.5">
                  Listing Purpose *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Buy / Sell', 'Share / Borrow', 'Free Donation'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => handleListingTypeChange(type)}
                      className={`py-2 px-1 text-center font-black text-xs uppercase border-2 border-black transition-all ${
                        formData.listingType === type 
                          ? 'bg-neo-yellow shadow-neo-sm' 
                          : 'bg-[#F8F5EE] hover:bg-white'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-mono-brutal font-bold uppercase mb-1">
                  Book / Notes Title *
                </label>
                <input
                  type="text"
                  name="title"
                  required
                  placeholder="e.g. Database System Concepts (Korth 7th Ed.)"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full h-11 px-3 bg-[#F8F5EE] border-2 border-black font-semibold text-xs focus:outline-none focus:bg-white focus:shadow-neo transition-all"
                />
              </div>

              {/* Author & Subject */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono-brutal font-bold uppercase mb-1">
                    Author / Notes Contributor *
                  </label>
                  <input
                    type="text"
                    name="author"
                    required
                    placeholder="e.g. Silberschatz & Korth"
                    value={formData.author}
                    onChange={handleChange}
                    className="w-full h-11 px-3 bg-[#F8F5EE] border-2 border-black font-semibold text-xs focus:outline-none focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-brutal font-bold uppercase mb-1">
                    Subject / Course Code *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder="e.g. DBMS / CS401"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full h-11 px-3 bg-[#F8F5EE] border-2 border-black font-semibold text-xs focus:outline-none focus:bg-white"
                  />
                </div>
              </div>

              {/* Department & Semester */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono-brutal font-bold uppercase mb-1">
                    Department *
                  </label>
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="w-full h-11 px-2.5 bg-[#F8F5EE] border-2 border-black font-bold text-xs uppercase focus:outline-none cursor-pointer"
                  >
                    {DEPARTMENTS.filter(d => d !== 'All Departments').map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono-brutal font-bold uppercase mb-1">
                    Semester *
                  </label>
                  <select
                    name="semester"
                    value={formData.semester}
                    onChange={handleChange}
                    className="w-full h-11 px-2.5 bg-[#F8F5EE] border-2 border-black font-bold text-xs uppercase focus:outline-none cursor-pointer"
                  >
                    {SEMESTERS.filter(s => s !== 'All Semesters').map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Category, Language & Condition */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-mono-brutal font-bold uppercase mb-1">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full h-11 px-2.5 bg-[#F8F5EE] border-2 border-black font-bold text-xs uppercase focus:outline-none cursor-pointer"
                  >
                    {STUDENT_CATEGORIES.filter(c => c.id !== 'all').map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono-brutal font-bold uppercase mb-1">
                    Language *
                  </label>
                  <select
                    name="language"
                    value={formData.language}
                    onChange={handleChange}
                    className="w-full h-11 px-2.5 bg-[#F8F5EE] border-2 border-black font-bold text-xs uppercase focus:outline-none cursor-pointer"
                  >
                    {LANGUAGES.filter(l => l !== 'All Languages').map(l => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono-brutal font-bold uppercase mb-1">
                    Condition *
                  </label>
                  <select
                    name="condition"
                    value={formData.condition}
                    onChange={handleChange}
                    className="w-full h-11 px-2.5 bg-[#F8F5EE] border-2 border-black font-bold text-xs uppercase focus:outline-none cursor-pointer"
                  >
                    {CONDITIONS.filter(c => c !== 'All Conditions').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Price in ₹ & MRP */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono-brutal font-bold uppercase mb-1">
                    Your Price (₹) {formData.listingType === 'Free Donation' ? '(Free)' : '*'}
                  </label>
                  <input
                    type="number"
                    step="10"
                    name="price"
                    disabled={formData.listingType === 'Free Donation'}
                    placeholder="250"
                    value={formData.listingType === 'Free Donation' ? '0' : formData.price}
                    onChange={handleChange}
                    className="w-full h-11 px-3 bg-[#F8F5EE] border-2 border-black font-mono-brutal font-black text-xs focus:outline-none disabled:opacity-60"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-brutal font-bold uppercase mb-1">
                    Original Print MRP (₹)
                  </label>
                  <input
                    type="number"
                    step="10"
                    name="originalPrice"
                    placeholder="750"
                    value={formData.originalPrice}
                    onChange={handleChange}
                    className="w-full h-11 px-3 bg-[#F8F5EE] border-2 border-black font-mono-brutal font-semibold text-xs focus:outline-none"
                  />
                </div>
              </div>

              {/* Pickup Location */}
              <div>
                <label className="block text-xs font-mono-brutal font-bold uppercase mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-red-600" />
                  <span>Campus Handover Location *</span>
                </label>
                <input
                  type="text"
                  name="pickupLocation"
                  required
                  placeholder="e.g. Central Library Steps / Canteen Quadrangle"
                  value={formData.pickupLocation}
                  onChange={handleChange}
                  className="w-full h-11 px-3 bg-[#F8F5EE] border-2 border-black font-semibold text-xs focus:outline-none"
                />
              </div>

              {/* Cover Presets */}
              <div>
                <label className="block text-xs font-mono-brutal font-bold uppercase mb-1">
                  Select Cover Style
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-2">
                  {PRESET_COVERS.map((preset, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setFormData(prev => ({ ...prev, coverImage: preset.url }))}
                      className={`p-1.5 border-2 border-black text-[10px] font-bold text-left truncate transition-colors ${
                        formData.coverImage === preset.url ? 'bg-neo-yellow font-black' : 'bg-[#F8F5EE] hover:bg-white'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Syllabus / Notes details */}
              <div>
                <label className="block text-xs font-mono-brutal font-bold uppercase mb-1">
                  Syllabus Coverage & Page Condition Notes
                </label>
                <textarea
                  rows="3"
                  name="synopsis"
                  placeholder="Describe chapters covered, missing pages if any, highlighting..."
                  value={formData.synopsis}
                  onChange={handleChange}
                  className="w-full p-3 bg-[#F8F5EE] border-2 border-black text-xs font-medium focus:outline-none focus:bg-white"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-neo-mint neo-btn text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 mt-4"
              >
                <Sparkles className="w-4 h-4 stroke-[2.5]" />
                <span>Publish Listing on Campus (₹0 Fee)</span>
              </button>
            </form>
          )}
        </div>

        {/* Live Preview & Seller Tips Column (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Live Preview Card */}
          <div className="bg-[#F8F5EE] border-3 border-black p-5 space-y-4">
            <div className="font-mono-brutal text-xs font-black uppercase text-zinc-600 flex items-center justify-between border-b-2 border-black/20 pb-2">
              <span>Live Buyer Card Preview:</span>
              <span className="bg-black text-white px-1.5 py-0.5 text-[10px]">PREVIEW</span>
            </div>

            <div className="bg-white border-2 border-black p-4 shadow-neo-sm">
              <div className="relative aspect-[3/4] w-full border border-black overflow-hidden mb-3">
                <img
                  src={formData.coverImage}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 left-2 bg-neo-yellow border border-black px-1.5 py-0.5 text-[10px] font-black font-mono-brutal uppercase">
                  {formData.listingType}
                </div>
                <div className="absolute bottom-2 left-2 bg-white border border-black px-1.5 py-0.5 text-[10px] font-black font-mono-brutal uppercase">
                  {formData.condition}
                </div>
              </div>

              <div className="text-[10px] font-mono-brutal font-bold text-zinc-500 uppercase">
                {formData.department} • {formData.semester}
              </div>

              <h4 className="font-black text-base truncate mt-0.5">
                {formData.title || 'Untitled Book / Material'}
              </h4>
              <p className="text-xs text-zinc-600 font-semibold">
                by {formData.author || 'Author Name'}
              </p>

              <div className="mt-2 text-[11px] font-mono-brutal text-zinc-700 flex items-center gap-1 bg-[#F8F5EE] p-1.5 border border-black/30">
                <MapPin className="w-3 h-3 text-red-600 flex-shrink-0" />
                <span className="truncate">{formData.pickupLocation}</span>
              </div>

              <div className="flex items-baseline justify-between mt-3 pt-2 border-t border-black/20">
                <span className="font-mono-brutal font-black text-xl">
                  {formData.listingType === 'Free Donation' ? 'FREE' : `₹${formData.price || 0}`}
                </span>
                {formData.originalPrice && formData.listingType !== 'Free Donation' && (
                  <span className="text-xs text-zinc-500 line-through">
                    ₹{formData.originalPrice}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Pricing Tips & Safety Guidelines */}
          <div className="bg-white neo-box p-5 space-y-3">
            <h4 className="font-black text-sm uppercase flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-neo-pink" />
              <span>Campus Seller Guidelines</span>
            </h4>
            
            <ul className="space-y-2 text-xs font-semibold text-zinc-700">
              <li className="flex items-start gap-2">
                <span className="font-black text-black">1.</span>
                <span><strong>Fair Pricing:</strong> Standard textbooks typically sell quickly at 40%–60% below the printed MRP.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-black">2.</span>
                <span><strong>Handwritten Notes:</strong> Topper notes spiral copies are typically requested at ₹80–₹140 to cover xerox costs.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-black">3.</span>
                <span><strong>Public Handovers:</strong> Always meet at common spots like the Central Library Steps, Canteen, or Department foyer during daylight hours.</span>
              </li>
            </ul>

            <div className="pt-2 border-t border-black/20 flex items-center justify-between">
              <span className="text-xs font-mono-brutal font-bold">Active Listings: {userListings.length}</span>
              <button
                onClick={() => onSelectTab('profile')}
                className="text-xs font-mono-brutal font-black uppercase underline hover:text-neo-pink"
              >
                Manage My Listings →
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
