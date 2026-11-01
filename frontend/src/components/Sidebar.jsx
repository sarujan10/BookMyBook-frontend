import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  PlusCircle, 
  RefreshCw, 
  HeartHandshake, 
  PenTool, 
  GraduationCap, 
  Package, 
  MessageSquare, 
  Heart, 
  User, 
  BookOpen, 
  ChevronLeft, 
  ChevronRight, 
  X,
  Users
} from 'lucide-react';

export default function Sidebar({
  activeTab,
  onSelectTab,
  isCollapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  unreadMessagesCount,
  wishlistCount,
  activeOrdersCount
}) {
  const MENU_SECTIONS = [
    {
      sectionTitle: 'Marketplace',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'buy', label: 'Buy Books', icon: ShoppingBag, badge: 'Shop', badgeColor: 'bg-neo-yellow' },
        { id: 'community', label: 'Reader Community', icon: Users, badge: 'Circles', badgeColor: 'bg-neo-pink text-white' },
      ]
    },
    {
      sectionTitle: 'Academic Materials',
      items: [
        { id: 'materials', label: 'College & Exams', icon: GraduationCap },
        { id: 'notes', label: 'Handwritten Notes', icon: PenTool, badge: 'Toppers', badgeColor: 'bg-neo-yellow' },
      ]
    },
    {
      sectionTitle: 'Circular Exchange',
      items: [
        { id: 'sell', label: 'Sell Books', icon: PlusCircle, badge: '0% Fee', badgeColor: 'bg-neo-mint' },
        { id: 'share', label: 'Share / Borrow', icon: RefreshCw, badge: 'Loans', badgeColor: 'bg-[#BAE6FD]' },
        { id: 'donate', label: 'Donate Books', icon: HeartHandshake, badge: 'Free ₹0', badgeColor: 'bg-green-300' },
      ]
    },
    {
      sectionTitle: 'My Shelf',
      items: [
        { id: 'orders', label: 'My Orders', icon: Package, count: activeOrdersCount },
        { id: 'messages', label: 'Messages', icon: MessageSquare, count: unreadMessagesCount },
        { id: 'wishlist', label: 'Wishlist', icon: Heart, count: wishlistCount },
        { id: 'profile', label: 'Reader Profile', icon: User },
      ]
    }
  ];

  const handleItemClick = (id) => {
    onSelectTab(id);
    if (mobileOpen) {
      onCloseMobile();
    }
  };

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between bg-white select-none">
      {/* Brand Header */}
      <div>
        <div className="h-20 border-b-3 border-black px-4 flex items-center justify-between bg-[#F8F5EE]">
          <div 
            onClick={() => handleItemClick('dashboard')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 bg-neo-yellow neo-box-sm flex items-center justify-center font-black group-hover:-rotate-3 transition-transform">
              <BookOpen className="w-6 h-6 stroke-[2.5]" />
            </div>
            {!isCollapsed && (
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-tighter leading-none font-display">
                  BOOK<span className="text-neo-pink">MY</span>BOOK
                </span>
                <span className="text-[10px] font-mono-brutal font-bold tracking-wider text-black bg-neo-mint px-1 border border-black mt-1 inline-block self-start">
                  READERS & CAMPUS
                </span>
              </div>
            )}
          </div>

          {/* Mobile close button */}
          <button
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 border-2 border-black hover:bg-black hover:text-white"
            aria-label="Close menu"
          >
            <X className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        {/* Grouped Navigation Items */}
        <nav className="p-3 space-y-4 overflow-y-auto max-h-[calc(100vh-175px)]">
          {MENU_SECTIONS.map((section, sIdx) => (
            <div key={sIdx} className="space-y-1">
              {!isCollapsed && (
                <div className="text-[10px] font-mono-brutal font-black uppercase tracking-wider text-zinc-500 px-3 py-1">
                  {section.sectionTitle}
                </div>
              )}

              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item.id)}
                    title={isCollapsed ? item.label : undefined}
                    className={`w-full flex items-center gap-3 px-3 py-2 font-bold text-xs uppercase tracking-wide transition-all border-2 ${
                      isActive
                        ? 'bg-neo-yellow border-black shadow-neo-sm translate-x-1 font-black text-black'
                        : 'bg-transparent border-transparent hover:border-black hover:bg-[#F8F5EE] text-zinc-800'
                    } ${isCollapsed ? 'justify-center px-0' : ''}`}
                  >
                    <Icon className={`w-4 h-4 flex-shrink-0 stroke-[2.5] ${isActive ? 'text-black' : 'text-zinc-700'}`} />

                    {!isCollapsed && (
                      <div className="flex-1 flex items-center justify-between text-left">
                        <span className="truncate">{item.label}</span>
                        
                        {item.badge && (
                          <span className={`text-[10px] font-mono-brutal font-black uppercase px-1.5 py-0.2 border border-black ${item.badgeColor || 'bg-white'}`}>
                            {item.badge}
                          </span>
                        )}

                        {typeof item.count === 'number' && item.count > 0 && (
                          <span className="font-mono-brutal text-[10px] font-black bg-red-500 text-white border border-black px-1.5 py-0.2 min-w-5 text-center">
                            {item.count}
                          </span>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom Profile Widget & Collapse Toggle */}
      <div className="border-t-3 border-black p-3 bg-[#F8F5EE] space-y-2">
        <div 
          onClick={() => handleItemClick('profile')}
          className={`flex items-center gap-3 p-2 bg-white border-2 border-black hover:bg-neo-yellow transition-colors cursor-pointer ${
            isCollapsed ? 'justify-center' : ''
          }`}
        >
          <div className="w-8 h-8 bg-neo-pink text-white font-mono-brutal font-black text-xs flex items-center justify-center border border-black flex-shrink-0">
            RS
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <div className="font-black text-xs truncate">Rahul Sharma</div>
              <div className="text-[10px] font-mono-brutal text-zinc-600 truncate">DTU • Avid Reader</div>
            </div>
          )}
        </div>

        {/* Desktop Collapse Toggle */}
        <button
          onClick={onToggleCollapse}
          className="hidden lg:flex w-full items-center justify-center gap-2 py-2 bg-black text-white text-xs font-mono-brutal font-bold uppercase hover:bg-zinc-800 transition-colors"
          title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4" />
              <span>Collapse Menu</span>
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside 
        className={`hidden lg:block fixed top-0 left-0 h-screen bg-white border-r-3 border-black z-30 transition-all duration-200 ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div 
          onClick={onCloseMobile}
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-xs z-50 animate-in fade-in duration-200"
        />
      )}

      {/* Mobile Drawer Panel */}
      <aside 
        className={`lg:hidden fixed top-0 left-0 h-screen w-72 bg-white border-r-3 border-black z-50 transition-transform duration-200 shadow-neo-xl ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
