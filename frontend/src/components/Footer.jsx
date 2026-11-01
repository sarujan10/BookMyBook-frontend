import React, { useState } from 'react';
import { 
  BookOpen, 
  Send, 
  Check, 
  ShieldCheck, 
  Sparkles
} from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 3000);
  };

  return (
    <footer className="mt-16 border-t-3 border-black bg-white select-none">
      {/* Student Alerts Strip */}
      <div className="bg-neo-yellow border-b-3 border-black py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-black text-white text-xs font-mono-brutal font-black uppercase mb-1">
              <Sparkles className="w-3.5 h-3.5 text-neo-yellow" />
              <span>Campus Semester Alerts</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-black">
              Get Notified of Senior Notes Drops & Free Book Giveaways
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-zinc-800">
              Zero spam. Only relevant branch semester notes, university exam PYQs, and campus updates.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full lg:w-auto flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              required
              placeholder="Enter your student email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 px-4 bg-white border-2 border-black font-semibold text-xs w-full sm:w-80 focus:outline-none focus:shadow-neo"
            />
            <button
              type="submit"
              className="h-12 px-6 bg-black text-white neo-btn border-black hover:bg-zinc-800 text-xs uppercase font-mono-brutal font-black tracking-wider flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {subscribed ? (
                <>
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Subscribed!</span>
                </>
              ) : (
                <>
                  <span>Join Campus Network</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Sitemap */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-neo-yellow neo-box-sm flex items-center justify-center font-black">
                <BookOpen className="w-6 h-6 stroke-[2.5]" />
              </div>
              <span className="font-black text-2xl tracking-tighter font-display">
                BOOK<span className="text-neo-pink">MY</span>BOOK
              </span>
            </div>

            <p className="text-xs sm:text-sm text-zinc-600 font-medium max-w-sm leading-relaxed">
              India's student-powered academic marketplace. Connect directly with fellow college peers to buy, sell, borrow, and donate semester textbooks, handwritten notes, and lab manuals at zero commission.
            </p>

            <div className="pt-2 flex items-center gap-2 font-mono-brutal text-xs font-bold text-zinc-700">
              <ShieldCheck className="w-4 h-4 text-green-600 stroke-[2.5]" />
              <span>Verified Campus Handover Protocol</span>
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="space-y-3">
            <h4 className="font-mono-brutal text-xs font-black uppercase tracking-wider text-black">
              Academic Materials
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-zinc-700">
              <li><span className="hover:underline hover:text-black cursor-pointer">Engineering Textbooks</span></li>
              <li><span className="hover:underline hover:text-black cursor-pointer">Handwritten Study Notes</span></li>
              <li><span className="hover:underline hover:text-black cursor-pointer">Lab Manuals & Records</span></li>
              <li><span className="hover:underline hover:text-black cursor-pointer">University PYQ Solved</span></li>
              <li><span className="hover:underline hover:text-black cursor-pointer">GATE & Aptitude Prep</span></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="space-y-3">
            <h4 className="font-mono-brutal text-xs font-black uppercase tracking-wider text-black">
              Student Actions
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-zinc-700">
              <li><span className="hover:underline hover:text-black cursor-pointer">List Semester Book (0% Fee)</span></li>
              <li><span className="hover:underline hover:text-black cursor-pointer">Donate to Juniors (₹0)</span></li>
              <li><span className="hover:underline hover:text-black cursor-pointer">Peer Borrowing (7-30 Days)</span></li>
              <li><span className="hover:underline hover:text-black cursor-pointer">Handover Guidelines</span></li>
              <li><span className="hover:underline hover:text-black cursor-pointer">Campus Rep Program</span></li>
            </ul>
          </div>

          {/* Links Column 3 */}
          <div className="space-y-3">
            <h4 className="font-mono-brutal text-xs font-black uppercase tracking-wider text-black">
              Handover Spots
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-zinc-700">
              <li><span className="hover:underline hover:text-black cursor-pointer">Central Library Steps</span></li>
              <li><span className="hover:underline hover:text-black cursor-pointer">Canteen Quadrangle</span></li>
              <li><span className="hover:underline hover:text-black cursor-pointer">Department Common Room</span></li>
              <li><span className="hover:underline hover:text-black cursor-pointer">Hostel Reception Desks</span></li>
              <li><span className="hover:underline hover:text-black cursor-pointer">Campus Main Gate</span></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t-2 border-black flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-brutal font-bold text-zinc-600">
          <div>
            © 2026 BOOKMYBOOK CAMPUS. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-4">
            <span className="bg-neo-yellow text-black px-2 py-0.5 border border-black text-[10px]">
              CAMPUS STUDENT DASHBOARD v2.0
            </span>
            <span>PRIVACY</span>
            <span>•</span>
            <span>TERMS</span>
            <span>•</span>
            <span>PEER SAFETY</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
