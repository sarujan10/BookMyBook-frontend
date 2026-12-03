import React, { useState } from 'react';
import {
  Search,
  Bell,
  Heart,
  Menu,
  PlusCircle,
  MapPin,
  X,
} from 'lucide-react';

export default function TopNavbar({
  searchQuery = '',
  onSearchChange,
  wishlistCount = 0,
  onOpenSellModal,
  onOpenMobileSidebar,
  notifications = [],
  onMarkNotificationAsRead,
  onMarkAllNotificationsRead,
  onSelectTab,
  activeTab = 'dashboard',
}) {
  const [showNotifications, setShowNotifications] = useState(false);

  const safeNotifications = Array.isArray(notifications)
    ? notifications
    : [];

  const unreadNotifs = safeNotifications.filter(
    (notification) => !notification.read
  ).length;

  const handleSearchInput = (value) => {
    if (typeof onSearchChange === 'function') {
      onSearchChange(value);
    }

    if (
      activeTab === 'dashboard' &&
      value.trim().length > 0 &&
      typeof onSelectTab === 'function'
    ) {
      onSelectTab('buy');
    }
  };

  const handleSelectTab = (tab) => {
    if (typeof onSelectTab === 'function') {
      onSelectTab(tab);
    }
  };

  const handleMarkNotificationRead = (id) => {
    if (typeof onMarkNotificationAsRead === 'function') {
      onMarkNotificationAsRead(id);
    }
  };

  const handleMarkAllRead = () => {
    if (typeof onMarkAllNotificationsRead === 'function') {
      onMarkAllNotificationsRead();
    }
  };

  return (
    <header className="sticky top-0 z-20 w-full bg-[#F8F5EE] border-b-2 border-black">
      {/* Campus & Community Announcement Ticker */}
      <div className="bg-neo-yellow border-b-2 border-black py-1 px-4 overflow-hidden select-none">
        <div className="animate-marquee whitespace-nowrap text-xs font-bold font-mono-brutal uppercase text-black flex items-center gap-6">
          <span>
            📚 INCLUSIVE BOOK COMMUNITY: NOVELS, COMICS, MANGA, KIDS, BIOGRAPHIES & ACADEMICS
          </span>
          <span>•</span>
          <span>
            📍 VERIFIED HANDOVERS: CAMPUS LIBRARIES, BOOK CAFES & METRO LOUNGES
          </span>
          <span>•</span>
          <span>⚡ 0% COMMISSIONS ON ALL READER-TO-READER EXCHANGES</span>
          <span>•</span>
          <span>
            🤝 BUY, SELL, SHARE & DONATE PRE-LOVED BOOKS NATIONWIDE
          </span>
          <span>•</span>
          <span>
            🎓 COLLEGE TEXTBOOKS & TOPPER HANDWRITTEN NOTES ALWAYS AVAILABLE
          </span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="px-4 sm:px-6 min-h-16 flex items-center justify-between gap-3 bg-white">
        {/* Mobile Menu and Campus Tag */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenMobileSidebar?.()}
            className="lg:hidden p-2 border-2 border-black bg-white hover:bg-neo-yellow transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5 stroke-[2.5]" />
          </button>

          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-[#F8F5EE] border-2 border-black font-mono-brutal text-xs font-bold">
            <MapPin className="w-3.5 h-3.5 text-red-600" />
            <span className="truncate max-w-[200px] md:max-w-xs">
              All Readers & Campus Hub
            </span>
          </div>
        </div>

        {/* Global Search */}
        <div className="flex-1 min-w-0 max-w-lg mx-2">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search novels, authors, manga, academic notes, genres..."
              value={searchQuery ?? ''}
              onChange={(event) =>
                handleSearchInput(event.target.value)
              }
              className="w-full h-10 pl-10 pr-12 bg-[#F8F5EE] border-2 border-black rounded-none font-semibold text-xs text-black placeholder:text-zinc-500 focus:outline-none focus:bg-white focus:shadow-neo-sm transition-all"
              aria-label="Search books and study materials"
            />

            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-700 pointer-events-none" />

            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  if (typeof onSearchChange === 'function') {
                    onSearchChange('');
                  }
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold bg-zinc-200 px-1 py-1 border border-black hover:bg-neo-yellow"
                aria-label="Clear search"
              >
                CLEAR
              </button>
            )}
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* List Book */}
          <button
            type="button"
            onClick={() => onOpenSellModal?.()}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-neo-mint neo-btn text-xs font-black uppercase tracking-wider text-black"
          >
            <PlusCircle className="w-4 h-4 stroke-[2.5]" />
            <span>List Book</span>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setShowNotifications((previous) => !previous)
              }
              className="relative p-2 bg-[#F8F5EE] border-2 border-black hover:bg-neo-yellow transition-colors"
              title="Notifications"
              aria-label="View notifications"
              aria-expanded={showNotifications}
            >
              <Bell className="w-4 h-4 stroke-[2.5]" />

              {unreadNotifs > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-black min-w-4 h-4 px-0.5 border border-black flex items-center justify-center">
                  {unreadNotifs}
                </span>
              )}
            </button>

            {showNotifications && (
              <div
                className="absolute right-0 mt-2 w-[min(20rem,90vw)] sm:w-96 bg-white border-2 border-black shadow-[4px_4px_0px_#000] z-50"
                onClick={(event) => event.stopPropagation()}
              >
                {/* Notification Header */}
                <div className="bg-neo-yellow border-b-2 border-black p-3 flex items-center justify-between gap-2">
                  <span className="font-mono-brutal text-xs font-black uppercase">
                    Notifications ({unreadNotifs} Unread)
                  </span>

                  <div className="flex items-center gap-1">
                    {unreadNotifs > 0 && (
                      <button
                        type="button"
                        onClick={handleMarkAllRead}
                        className="text-[10px] font-mono-brutal font-bold uppercase underline mr-2"
                      >
                        Mark All Read
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setShowNotifications(false)}
                      className="p-1 border border-black bg-white hover:bg-black hover:text-white"
                      aria-label="Close notifications"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Notification List */}
                <div className="divide-y divide-black/20 max-h-72 overflow-y-auto">
                  {safeNotifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-zinc-500 font-mono-brutal">
                      No notifications at the moment.
                    </div>
                  ) : (
                    safeNotifications.map((notification, index) => (
                      <div
                        key={notification.id ?? index}
                        role="button"
                        tabIndex={0}
                        onClick={() =>
                          handleMarkNotificationRead(notification.id)
                        }
                        onKeyDown={(event) => {
                          if (
                            event.key === 'Enter' ||
                            event.key === ' '
                          ) {
                            event.preventDefault();
                            handleMarkNotificationRead(notification.id);
                          }
                        }}
                        className={`p-3 cursor-pointer hover:bg-zinc-50 transition-colors ${notification.read
                          ? 'opacity-70 bg-white'
                          : 'bg-[#FFFDF5]'
                          }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-black text-xs">
                            {notification.title ?? 'Notification'}
                          </span>

                          <span className="font-mono-brutal text-[10px] text-zinc-500">
                            {notification.time ?? ''}
                          </span>
                        </div>

                        <p className="text-xs text-zinc-700 leading-snug">
                          {notification.message ?? ''}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                {/* Notification Footer */}
                <div className="p-2 border-t-2 border-black bg-[#F8F5EE] text-center">
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectTab('orders');
                      setShowNotifications(false);
                    }}
                    className="text-xs font-mono-brutal font-bold underline hover:text-neo-pink"
                  >
                    View All Handover Orders →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Wishlist */}
          <button
            type="button"
            onClick={() => handleSelectTab('wishlist')}
            className="relative p-2 bg-[#F8F5EE] border-2 border-black hover:bg-neo-pink hover:text-white transition-colors"
            title="Saved Materials"
            aria-label="Wishlist"
          >
            <Heart className="w-4 h-4 stroke-[2.5]" />

            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-neo-pink text-white text-[10px] font-black min-w-4 h-4 px-0.5 border border-black flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Student Profile */}
          <button
            type="button"
            onClick={() => handleSelectTab('profile')}
            className="flex items-center gap-2 p-1 sm:px-2 sm:py-1 border-2 border-black bg-[#F8F5EE] hover:bg-neo-yellow transition-colors"
            title="View Profile"
          >
            <div className="w-6 h-6 bg-neo-pink text-white font-mono-brutal font-black text-[11px] flex items-center justify-center border border-black">
              RS
            </div>

            <span className="hidden md:inline font-black text-xs">
              Rahul
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}