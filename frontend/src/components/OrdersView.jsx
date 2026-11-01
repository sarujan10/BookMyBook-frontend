import React, { useState } from 'react';
import { 
  Package, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  MessageSquare,
  Sparkles 
} from 'lucide-react';

export default function OrdersView({
  orders,
  onOpenMessagesWithPeer,
  onCompleteOrder,
  onSelectTab
}) {
  const [activeTab, setActiveTab] = useState('my-orders'); // 'my-orders' or 'seller-requests'

  // Realistic sample incoming seller requests
  const [sellerRequests, setSellerRequests] = useState([
    {
      id: 'REQ-IN-101',
      studentName: 'Pooja Nair',
      studentCollege: 'VIT Vellore • ECE Final Year',
      bookTitle: 'Computer Organization & Architecture (Stallings)',
      offeredAmount: 280,
      proposedLocation: 'Central Library Photocopy Shop',
      proposedTime: 'Tomorrow at 1:15 PM (Lunch Break)',
      status: 'Action Required',
      statusColor: 'bg-neo-yellow text-black'
    },
    {
      id: 'REQ-IN-102',
      studentName: 'Kunal Singhania',
      studentCollege: 'Campus Tech • CSE 2nd Year',
      bookTitle: 'Python for Data Science - Handwritten Lab Manual',
      offeredAmount: 90,
      proposedLocation: 'Canteen Quadrangle',
      proposedTime: 'Today at 5:00 PM',
      status: 'Accepted',
      statusColor: 'bg-neo-mint text-black'
    }
  ]);

  const handleAcceptRequest = (id) => {
    setSellerRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Meetup Confirmed', statusColor: 'bg-neo-mint text-black' } : r));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b-3 border-black pb-4 gap-4">
        <div>
          <div className="inline-block px-2.5 py-0.5 bg-neo-mint border-2 border-black text-xs font-mono-brutal font-black uppercase mb-1 shadow-neo-sm">
            Campus Handover Protocol
          </div>
          <h2 className="text-3xl font-black uppercase tracking-tight">
            My Orders & Requests
          </h2>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex border-2 border-black bg-white p-1 gap-1">
          <button
            onClick={() => setActiveTab('my-orders')}
            className={`px-3 py-1.5 text-xs font-black uppercase transition-colors ${
              activeTab === 'my-orders' ? 'bg-neo-yellow border border-black shadow-neo-sm' : 'hover:bg-zinc-100'
            }`}
          >
            My Requests ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('seller-requests')}
            className={`px-3 py-1.5 text-xs font-black uppercase transition-colors ${
              activeTab === 'seller-requests' ? 'bg-neo-mint border border-black shadow-neo-sm' : 'hover:bg-zinc-100'
            }`}
          >
            Incoming Buyer Requests ({sellerRequests.length})
          </button>
        </div>
      </div>

      {/* Prototype Disclaimer */}
      <div className="p-3 bg-white border-2 border-black flex items-center justify-between text-xs font-mono-brutal font-semibold text-zinc-700">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-neo-yellow fill-black flex-shrink-0" />
          <span>Prototype Demonstration: Peer handover workflow simulation. Spring Boot backend will handle persistent order states.</span>
        </div>
        <span className="hidden sm:inline bg-black text-white px-2 py-0.5 text-[10px] font-black">
          LOCAL DEMO
        </span>
      </div>

      {/* Content based on Active Tab */}
      {activeTab === 'my-orders' ? (
        /* Buyer / Requestor Orders */
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="bg-white neo-box p-12 text-center space-y-4 my-8">
              <div className="w-16 h-16 bg-[#F8F5EE] border-2 border-black mx-auto flex items-center justify-center">
                <Package className="w-8 h-8 text-zinc-400" />
              </div>
              <h3 className="text-2xl font-black uppercase">No Active Handover Requests</h3>
              <p className="text-xs sm:text-sm font-medium text-zinc-600 max-w-md mx-auto">
                You haven't requested any materials yet. Browse semester textbooks, notes, or senior donations to arrange an in-person campus handover.
              </p>
              {onSelectTab && (
                <button
                  onClick={() => onSelectTab('buy')}
                  className="px-6 py-3 bg-neo-yellow neo-btn text-xs font-black uppercase tracking-wider"
                >
                  Browse Campus Materials
                </button>
              )}
            </div>
          ) : (
            orders.map((order) => {
              const isCompleted = order.status === 'Completed';

              return (
                <div 
                  key={order.id}
                  className="bg-white neo-box p-5 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-black/10 pb-3 gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono-brutal text-xs font-black bg-black text-white px-2 py-0.5">
                          {order.id}
                        </span>
                        <span className="font-mono-brutal text-xs text-zinc-500 font-bold">
                          Requested: {order.requestedOn}
                        </span>
                      </div>
                      <h3 className="font-black text-lg mt-1">{order.bookTitle}</h3>
                      <p className="text-xs text-zinc-600 font-semibold">by {order.author}</p>
                    </div>

                    <div className="text-right">
                      <div className="font-mono-brutal text-xl font-black">
                        {order.amount === 0 ? 'FREE' : `₹${order.amount}`}
                      </div>
                      <span className={`inline-block font-mono-brutal text-[10px] font-black uppercase px-2 py-0.5 border border-black mt-1 ${order.statusColor}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>

                  {/* Handover Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 bg-[#F8F5EE] p-3 border-2 border-black text-xs">
                    <div>
                      <span className="font-mono-brutal text-[10px] font-bold text-zinc-500 uppercase block">Student Contributor:</span>
                      <span className="font-black text-sm text-black">{order.sellerName}</span>
                      <p className="text-[11px] text-zinc-600 font-mono-brutal mt-0.5">{order.sellerContact}</p>
                    </div>

                    <div>
                      <span className="font-mono-brutal text-[10px] font-bold text-zinc-500 uppercase block flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-red-600" />
                        Handover Spot:
                      </span>
                      <span className="font-black text-xs text-black">{order.meetupLocation}</span>
                    </div>

                    <div>
                      <span className="font-mono-brutal text-[10px] font-bold text-zinc-500 uppercase block flex items-center gap-1">
                        <Clock className="w-3 h-3 text-blue-600" />
                        Scheduled Time:
                      </span>
                      <span className="font-black text-xs text-black">{order.meetupTime}</span>
                    </div>
                  </div>

                  {/* Note / Action Row */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                    <p className="text-xs text-zinc-600 font-medium">
                      💡 {order.notes}
                    </p>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <button
                        onClick={() => onOpenMessagesWithPeer(order.sellerName)}
                        className="flex-1 sm:flex-initial px-4 py-2 bg-white border-2 border-black font-bold text-xs uppercase hover:bg-neo-yellow transition-colors flex items-center justify-center gap-1.5"
                      >
                        <MessageSquare className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>Chat with {order.sellerName.split(' ')[0]}</span>
                      </button>

                      {!isCompleted ? (
                        <button
                          onClick={() => onCompleteOrder && onCompleteOrder(order.id)}
                          className="flex-1 sm:flex-initial px-4 py-2 bg-neo-mint neo-btn text-xs font-black uppercase tracking-wider"
                        >
                          Mark Handover Received
                        </button>
                      ) : (
                        <span className="px-4 py-2 bg-zinc-200 border-2 border-black text-xs font-bold font-mono-brutal text-zinc-600 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-700" />
                          Handover Finished
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      ) : (
        /* Seller / Contributor Requests */
        <div className="space-y-4">
          {sellerRequests.length === 0 ? (
            <div className="bg-white neo-box p-12 text-center space-y-3">
              <h4 className="font-black text-lg uppercase">No Pending Buyer Requests</h4>
              <p className="text-xs text-zinc-600">When other students request your published listings, they will appear here.</p>
            </div>
          ) : (
            sellerRequests.map((req) => (
              <div 
                key={req.id}
                className="bg-white neo-box p-5 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-black/10 pb-3 gap-2">
                  <div>
                    <span className="font-mono-brutal text-xs font-black bg-black text-white px-2 py-0.5">
                      {req.id}
                    </span>
                    <h3 className="font-black text-lg mt-1">{req.bookTitle}</h3>
                    <p className="text-xs text-zinc-600 font-semibold">
                      Requesting Student: <strong className="text-black">{req.studentName}</strong> ({req.studentCollege})
                    </p>
                  </div>

                  <div className="text-right">
                    <div className="font-mono-brutal text-xl font-black">₹{req.offeredAmount}</div>
                    <span className={`inline-block font-mono-brutal text-[10px] font-black uppercase px-2 py-0.5 border border-black mt-1 ${req.statusColor}`}>
                      {req.status}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F8F5EE] p-3 border-2 border-black text-xs">
                  <div>
                    <span className="font-mono-brutal text-[10px] font-bold text-zinc-500 uppercase block">Proposed Meetup Location:</span>
                    <span className="font-black text-sm text-black flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-red-600" />
                      {req.proposedLocation}
                    </span>
                  </div>

                  <div>
                    <span className="font-mono-brutal text-[10px] font-bold text-zinc-500 uppercase block">Proposed Time:</span>
                    <span className="font-black text-sm text-black flex items-center gap-1 mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-blue-600" />
                      {req.proposedTime}
                    </span>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    onClick={() => onOpenMessagesWithPeer(req.studentName)}
                    className="px-4 py-2 bg-white border-2 border-black font-bold text-xs uppercase hover:bg-zinc-100"
                  >
                    Message Student
                  </button>

                  {req.status !== 'Meetup Confirmed' && req.status !== 'Accepted' && (
                    <button
                      onClick={() => handleAcceptRequest(req.id)}
                      className="px-5 py-2 bg-neo-mint neo-btn text-xs font-black uppercase"
                    >
                      Accept & Confirm Handover
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
}
