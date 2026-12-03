import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  MessageSquare, 
  ShieldCheck, 
  Search,
  Sparkles 
} from 'lucide-react';

export default function MessagesView({
  conversations,
  onSendMessage,
  activePeerName
}) {
  const [selectedConvId, setSelectedConvId] = useState(() => {
    if (activePeerName) {
      const match = conversations.find(c => c.peerName.toLowerCase().includes(activePeerName.toLowerCase()));
      if (match) return match.id;
    }
    return conversations[0]?.id || '';
  });

  const [inputMessage, setInputMessage] = useState('');
  const [searchConvQuery, setSearchConvQuery] = useState('');
  const chatBottomRef = useRef(null);

  const activeConv = conversations.find(c => c.id === selectedConvId) || conversations[0];

  // Auto-scroll chat to bottom on new message or conversation change
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages?.length, selectedConvId]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || !activeConv) return;

    onSendMessage(activeConv.id, inputMessage);
    setInputMessage('');
  };

  const filteredConversations = conversations.filter(c => 
    c.peerName.toLowerCase().includes(searchConvQuery.toLowerCase()) ||
    c.bookTitle.toLowerCase().includes(searchConvQuery.toLowerCase())
  );

  const QUICK_REPLIES = [
    "I am near the Central Library steps now!",
    "Can we meet at the canteen at 4:30 PM?",
    "Is UPI payment on the spot acceptable?",
    "Could you bring the spiral copy as well?"
  ];

  if (!conversations || conversations.length === 0) {
    return (
      <div className="bg-white neo-box p-12 text-center space-y-4 my-8">
        <div className="w-16 h-16 bg-[#F8F5EE] border-2 border-black mx-auto flex items-center justify-center">
          <MessageSquare className="w-8 h-8 text-zinc-400" />
        </div>
        <h3 className="text-2xl font-black uppercase">No Conversations Yet</h3>
        <p className="text-xs sm:text-sm font-medium text-zinc-600 max-w-md mx-auto">
          When you click "Contact Seller" on any book card or when peers enquire about your listings, your conversation threads will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b-3 border-black pb-4 gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#FED7AA] border-2 border-black text-xs font-mono-brutal font-black uppercase mb-1 shadow-neo-sm">
            Peer-to-Peer Enquiries
          </div>
          <h2 className="text-3xl font-black uppercase tracking-tight">
            Campus Enquiries & Chat
          </h2>
        </div>

        <span className="font-mono-brutal text-xs font-bold text-zinc-600 bg-white border border-black px-2.5 py-1">
          Active Student Threads: {conversations.length}
        </span>
      </div>

      {/* Prototype Banner */}
      <div className="p-3 bg-[#F8F5EE] border-2 border-black flex items-center justify-between text-xs font-mono-brutal font-medium text-zinc-700">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-neo-yellow fill-black" />
          <span>Interactive Prototype: Messages are simulated locally. Spring Boot WebSocket connection will be added in backend phase.</span>
        </div>
        <span className="hidden sm:inline bg-black text-white px-2 py-0.5 text-[10px] font-black uppercase">
          MOCK DATA
        </span>
      </div>

      {/* Split View Container */}
      <div className="bg-white neo-box grid grid-cols-1 md:grid-cols-12 min-h-[580px] overflow-hidden">
        
        {/* Left: Conversations List (4 cols) */}
        <div className="md:col-span-4 border-r-3 border-black flex flex-col bg-[#FDFBF7]">
          {/* Header & Search */}
          <div className="p-3 bg-[#F8F5EE] border-b-2 border-black space-y-2">
            <div className="font-mono-brutal text-xs font-black uppercase flex items-center justify-between">
              <span>Conversations</span>
              <span className="bg-neo-yellow px-1.5 py-0.2 border border-black text-[10px]">INBOX</span>
            </div>
            <div className="relative">
              <input
                type="text"
                placeholder="Filter chats by student or book..."
                value={searchConvQuery}
                onChange={(e) => setSearchConvQuery(e.target.value)}
                className="w-full h-8 pl-8 pr-2 bg-white border border-black text-[11px] font-semibold focus:outline-none"
              />
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            </div>
          </div>

          <div className="divide-y divide-black/15 overflow-y-auto flex-1">
            {filteredConversations.length === 0 ? (
              <div className="p-6 text-center text-xs text-zinc-500 font-mono-brutal">
                No matching conversations found.
              </div>
            ) : (
              filteredConversations.map((conv) => {
                const isSelected = conv.id === activeConv?.id;
                return (
                  <div
                    key={conv.id}
                    onClick={() => setSelectedConvId(conv.id)}
                    className={`p-3.5 cursor-pointer transition-colors ${
                      isSelected ? 'bg-neo-yellow/30 border-l-4 border-black' : 'hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-1 mb-1">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-7 h-7 bg-black text-white font-mono-brutal font-bold text-xs flex items-center justify-center flex-shrink-0">
                          {conv.peerAvatar}
                        </div>
                        <h4 className="font-black text-xs truncate">{conv.peerName}</h4>
                      </div>
                      <span className="font-mono-brutal text-[10px] text-zinc-500 whitespace-nowrap">{conv.lastTime}</span>
                    </div>

                    <p className="text-[11px] font-bold text-zinc-700 line-clamp-1">
                      {conv.bookTitle}
                    </p>
                    <p className="text-[11px] text-zinc-600 line-clamp-1 mt-0.5">
                      {conv.lastMessage}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Active Chat View (8 cols) */}
        {activeConv ? (
          <div className="md:col-span-8 flex flex-col justify-between bg-white">
            
            {/* Chat Header */}
            <div className="p-4 border-b-2 border-black bg-[#F8F5EE] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-neo-pink text-white font-mono-brutal font-black text-sm flex items-center justify-center border-2 border-black shadow-neo-sm">
                  {activeConv.peerAvatar}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-black text-sm">{activeConv.peerName}</h3>
                    <span className="inline-flex items-center text-[10px] text-green-700 font-bold font-mono-brutal">
                      <ShieldCheck className="w-3.5 h-3.5 stroke-[2.5]" />
                      Verified
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-600 font-semibold">{activeConv.peerRole}</p>
                  <p className="text-[10px] font-mono-brutal text-zinc-800 font-bold mt-0.5">
                    Regarding: <span className="underline">{activeConv.bookTitle}</span>
                  </p>
                </div>
              </div>

              <div className="hidden sm:block text-right">
                <span className="font-mono-brutal text-[10px] font-black uppercase bg-neo-mint px-2 py-0.5 border border-black">
                  CAMPUS PEER
                </span>
              </div>
            </div>

            {/* Messages Stream */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-3 flex-1 bg-dot-pattern max-h-[400px]">
              {activeConv.messages.map((msg) => {
                const isMe = msg.sender === 'user';
                return (
                  <div 
                    key={msg.id}
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    <div className={`max-w-md p-3 border-2 border-black text-xs font-semibold shadow-neo-sm ${
                      isMe 
                        ? 'bg-neo-yellow text-black' 
                        : 'bg-white text-zinc-900'
                    }`}>
                      {msg.text}
                    </div>
                    <span className="font-mono-brutal text-[10px] text-zinc-500 mt-1 px-1">
                      {msg.time}
                    </span>
                  </div>
                );
              })}
              <div ref={chatBottomRef} />
            </div>

            {/* Quick Reply Chips */}
            <div className="p-2 border-t border-black/20 bg-[#FDFBF7] flex flex-wrap gap-1.5">
              <span className="font-mono-brutal text-[10px] font-bold text-zinc-500 uppercase self-center mr-1">Quick:</span>
              {QUICK_REPLIES.map((reply, idx) => (
                <button
                  key={idx}
                  onClick={() => setInputMessage(reply)}
                  className="px-2 py-0.5 text-[10px] font-semibold bg-white border border-black hover:bg-neo-yellow transition-colors truncate max-w-[200px]"
                >
                  {reply}
                </button>
              ))}
            </div>

            {/* Chat Input Bar */}
            <form onSubmit={handleSend} className="p-3 border-t-3 border-black bg-white flex gap-2">
              <input
                type="text"
                required
                placeholder={`Message ${activeConv.peerName.split(' ')[0]}...`}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                className="flex-1 h-11 px-3 bg-[#F8F5EE] border-2 border-black font-semibold text-xs focus:outline-none focus:bg-white focus:shadow-neo-sm"
              />
              <button
                type="submit"
                className="h-11 px-5 bg-black text-white neo-btn border-black hover:bg-zinc-800 text-xs font-black uppercase flex items-center justify-center gap-1.5"
              >
                <span>Send</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

          </div>
        ) : (
          <div className="md:col-span-8 flex items-center justify-center p-12 text-zinc-500 font-mono-brutal text-xs">
            Select a conversation on the left to start chatting.
          </div>
        )}

      </div>

    </div>
  );
}
