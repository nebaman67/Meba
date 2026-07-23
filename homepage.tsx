import React, { useState } from 'react';
import { MapPin, Phone, Calendar, Users, Star, ArrowRight, X, Wifi, Bell, Shield, Car, Coffee, Send, Sparkles, ChevronRight, Copy, Check } from 'lucide-react';

const Header = ({ onOpenBooking }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#111111]/95 backdrop-blur-md text-white border-b border-neutral-800 shadow-lg">
      {/* Top Utility Bar */}
      <div className="bg-neutral-900 text-xs py-2 px-4 border-b border-neutral-800 text-neutral-400">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-1.5"><MapPin size={12} className="text-red-500" /> XP9W+H5F Mebrat Condominium, Addis Ababa</span>
            <a href="tel:+251911172074" className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone size={12} className="text-red-500" /> +251 911 172 074
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-neutral-400 font-medium">Welcome to Meba Hotel</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <div className="flex-1 flex justify-start">
            <a href="#" className="flex items-center space-x-2 sm:space-x-3 group">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-white font-serif font-bold text-lg sm:text-xl shadow-md group-hover:scale-105 transition-transform">
                M
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-base sm:text-xl font-bold tracking-wider text-white">MEBA HOTEL</span>
                <span className="text-[9px] sm:text-[10px] tracking-widest text-red-500 uppercase font-sans">Addis Ababa</span>
              </div>
            </a>
          </div>

          {/* Centered HOME Navigation */}
          <nav className="flex-1 flex justify-center">
            <a 
              href="#" 
              className="text-white font-serif uppercase tracking-widest text-xs sm:text-sm font-semibold border-b-2 border-red-500 pb-1 hover:text-red-400 transition-colors"
            >
              HOME
            </a>
          </nav>

          {/* Right Action Button */}
          <div className="flex-1 flex justify-end">
            <button 
              onClick={onOpenBooking}
              className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 sm:px-6 sm:py-2.5 rounded-none font-sans font-semibold text-[10px] sm:text-xs tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-red-600/30 active:scale-95 whitespace-nowrap"
            >
              BOOK NOW
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};

const HeroSection = ({ onOpenBooking }) => {
  return (
    <section className="relative h-[85vh] min-h-[550px] flex items-center justify-center bg-neutral-950 text-white overflow-hidden">
      {/* Background Image with Dark Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=80')` 
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-neutral-900/40" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600/20 border border-red-500/40 backdrop-blur-md mb-6">
          <Sparkles size={14} className="text-red-400" />
          <span className="text-xs uppercase tracking-widest text-red-300 font-semibold">Luxury & Comfort in Addis Ababa</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight drop-shadow-md">
          Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-red-500 to-amber-200">Meba Hotel</span>
        </h1>
        
        <p className="text-base sm:text-xl text-neutral-300 font-light max-w-2xl mb-10 tracking-wide leading-relaxed">
          THE PLACE WHERE YOU ARE LOOKING FOR
        </p>

        {/* Simplified Direct Booking Bar */}
        <div className="w-full max-w-md bg-neutral-900/90 backdrop-blur-xl p-3 sm:p-4 rounded-xl border border-neutral-700/60 shadow-2xl">
          <button 
            onClick={onOpenBooking}
            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-serif uppercase tracking-widest py-4 px-8 rounded-lg font-bold text-sm shadow-xl hover:shadow-red-600/40 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3"
          >
            <span>BOOK YOUR STAY NOW</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

const BrandIntroduction = () => {
  return (
    <section className="py-20 bg-white text-neutral-900">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="inline-block w-12 h-1 bg-red-600 mb-6 rounded-full" />
        <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-wide uppercase mb-4">
          WELCOME TO MEBA HOTEL
        </h2>
        <p className="text-neutral-500 italic font-serif mb-8 text-lg">
          Experience world-class hospitality, tranquil accommodations, and modern amenities in the heart of Addis Ababa.
        </p>
        <p className="text-neutral-600 leading-relaxed font-sans text-base max-w-2xl mx-auto">
          Meba Hotel blends contemporary design with authentic Ethiopian warmth. Situated conveniently at Mebrat Condominium, we offer refined rooms, exceptional service, and direct access to top city attractions.
        </p>
      </div>
    </section>
  );
};

const FeaturedAccommodations = ({ onSelectRoom }) => {
  const rooms = [
    {
      id: 1,
      title: 'Deluxe Executive Suite',
      price: '14,000 ETB',
      period: '/ night',
      image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
      features: ['King Size Bed', 'City View Balcony', 'High-Speed Wi-Fi', 'Complimentary Breakfast']
    },
    {
      id: 2,
      title: 'Superior Double Room',
      price: '11,000 ETB',
      period: '/ night',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
      features: ['Queen Bed', 'Workspace', '24/7 Room Service', 'Smart TV']
    },
    {
      id: 3,
      title: 'Standard Comfort Room',
      price: '8,000 ETB',
      period: '/ night',
      image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
      features: ['Single Bed', 'Modern Bathroom', 'High-Speed Wi-Fi', 'Air Conditioning']
    }
  ];

  return (
    <section className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-red-600 font-serif font-bold text-xs uppercase tracking-widest">ACCOMMODATIONS</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-900 mt-2">OUR FEATURED ROOMS</h2>
          <div className="w-16 h-0.5 bg-red-600 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div 
              key={room.id}
              className="bg-white border border-neutral-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              <div className="relative overflow-hidden h-64">
                <img 
                  src={room.image} 
                  alt={room.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-neutral-900/90 text-white px-3 py-1 font-serif text-sm font-bold shadow-lg">
                  <span className="text-red-400">{room.price}</span> {room.period}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-neutral-900 mb-4 group-hover:text-red-600 transition-colors">
                    {room.title}
                  </h3>
                  <ul className="space-y-2 mb-6 text-sm text-neutral-600">
                    {room.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <ChevronRight size={14} className="text-red-500" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button 
                  onClick={() => onSelectRoom(room)}
                  className="w-full bg-neutral-900 hover:bg-red-600 text-white py-3 font-serif uppercase tracking-widest text-xs font-semibold transition-colors duration-300"
                >
                  BOOK THIS ROOM
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AmenitiesShowcase = () => {
  const amenities = [
    { icon: <Wifi size={28} />, title: "High-Speed Wi-Fi", desc: "Uninterrupted connectivity throughout the hotel." },
    { icon: <Bell size={28} />, title: "24/7 Front Desk", desc: "Always available to assist with your every need." },
    { icon: <Coffee size={28} />, title: "Lounge & Dining", desc: "Exquisite culinary and beverage selections." },
    { icon: <Car size={28} />, title: "Secure Parking", desc: "Free on-site parking for all our guests." },
  ];

  return (
    <section className="py-20 bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-red-500 font-serif font-bold text-xs uppercase tracking-widest">GUEST SERVICES</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2">HOTEL AMENITIES</h2>
          <div className="w-16 h-0.5 bg-red-600 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {amenities.map((item, idx) => (
            <div 
              key={idx}
              className="p-8 bg-neutral-800/50 border border-neutral-800 hover:border-red-600/50 rounded-none text-center group hover:bg-neutral-800 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-neutral-900 text-red-500 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
                {item.icon}
              </div>
              <h3 className="font-serif text-lg font-bold mb-2">{item.title}</h3>
              <p className="text-neutral-400 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setIsSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-[#111111] text-neutral-400 pt-16 pb-8 px-4 text-sm border-t border-neutral-800">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          
          {/* Address Block */}
          <div>
            <h4 className="text-white font-serif uppercase tracking-widest mb-6 font-bold border-l-2 border-red-600 pl-3">
              ADDRESS
            </h4>
            <ul className="space-y-4 font-sans text-neutral-300">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 text-red-500 shrink-0 mt-1" />
                <span>XP9W+H5F Mebrat Condominium,<br />Addis Ababa</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-3 text-red-500 shrink-0" />
                <a href="tel:+251911172074" className="hover:text-red-400 transition-colors">
                  0911172074 (+251 911 172 074)
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Block */}
          <div>
            <h4 className="text-white font-serif uppercase tracking-widest mb-6 font-bold border-l-2 border-red-600 pl-3">
              NEWS LETTER
            </h4>
            <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
              Subscribe to our newsletter to receive the latest updates, special rates, and news from Meba Hotel.
            </p>
            
            {isSubscribed ? (
              <div className="p-3 bg-red-950/60 border border-red-800/80 text-red-300 text-xs rounded">
                Thank you for subscribing to Meba Hotel newsletter!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="email" 
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Your Email Address..." 
                  required
                  className="bg-neutral-900 border border-neutral-800 text-white text-xs px-4 py-3 flex-1 focus:outline-none focus:border-red-600"
                />
                <button 
                  type="submit" 
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 font-serif uppercase text-xs font-bold tracking-widest transition-colors flex items-center justify-center gap-2 shrink-0"
                >
                  <span>SEND</span>
                  <Send size={12} />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-neutral-800 pt-8 text-center text-xs text-neutral-500 font-sans">
          <p>© {new Date().getFullYear()} Meba Hotel. All rights reserved. Mebrat Condominium, Addis Ababa.</p>
        </div>
      </div>
    </footer>
  );
};

const copyTextToClipboard = async (text) => {
  // 1. Try modern Clipboard API safely wrapped in try-catch
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (err) {
    // Ignore blocked permissions policy error and proceed to fallback
  }

  // 2. Fallback method using document.execCommand for restricted sandboxes/iframes
  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.top = '0';
    textArea.style.left = '0';
    textArea.style.width = '2em';
    textArea.style.height = '2em';
    textArea.style.padding = '0';
    textArea.style.border = 'none';
    textArea.style.outline = 'none';
    textArea.style.boxShadow = 'none';
    textArea.style.background = 'transparent';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    return successful;
  } catch (fallbackErr) {
    console.warn('Fallback copy failed:', fallbackErr);
    return false;
  }
};

const BookingModal = ({ isOpen, onClose, selectedRoom }) => {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({ name: '', phone: '', date: '' });
  const [copiedInfo, setCopiedInfo] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const getSummary = () => {
    return `Meba Hotel Booking Request:\n• Name: ${formData.name || 'N/A'}\n• Phone: ${formData.phone || 'N/A'}\n• Check-in: ${formData.date || 'N/A'}\n• Room: ${selectedRoom ? selectedRoom.title : 'General Booking'}`;
  };

  const handleCopySummary = async () => {
    const text = getSummary();
    const success = await copyTextToClipboard(text);
    if (success) {
      setCopiedInfo(true);
      setTimeout(() => setCopiedInfo(false), 2500);
    }
  };

  const handleCopyPhone = async () => {
    const success = await copyTextToClipboard('0911172074');
    if (success) {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    }
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    const text = getSummary();

    // Safely attempt clipboard copy without unhandled promise rejection
    const copied = await copyTextToClipboard(text);
    if (copied) {
      setCopiedInfo(true);
    }

    const phoneUrl = 'tel:+251911172074';

    // Reliable native trigger for iOS Safari, Android Chrome, and WebFrames
    try {
      const anchor = document.createElement('a');
      anchor.href = phoneUrl;
      anchor.target = '_top';
      anchor.rel = 'noopener noreferrer';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    } catch (err) {
      window.location.href = phoneUrl;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-neutral-900 border border-neutral-800 w-full max-w-md p-6 relative text-white shadow-2xl">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-neutral-400 hover:text-white"
        >
          <X size={20} />
        </button>
        
        <h3 className="font-serif text-xl font-bold uppercase tracking-wider mb-2 text-white">
          Direct Room Booking
        </h3>
        <p className="text-xs text-neutral-400 mb-4">
          {selectedRoom ? `Selected: ${selectedRoom.title}` : 'Reserve your room at Meba Hotel'}
        </p>

        {copiedInfo && (
          <div className="mb-4 p-2.5 bg-emerald-950/80 border border-emerald-600/60 text-emerald-300 text-xs rounded flex items-center gap-2 animate-fadeIn">
            <Check size={14} className="text-emerald-400 shrink-0" />
            <span>Booking details copied to clipboard! Initiating call...</span>
          </div>
        )}

        <form onSubmit={handleConfirmBooking} className="space-y-4 text-xs">
          <div>
            <label className="block text-neutral-300 font-semibold mb-1">Full Name</label>
            <input 
              type="text" 
              required 
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="John Doe" 
              className="w-full bg-neutral-800 border border-neutral-700 p-2.5 text-white rounded focus:outline-none focus:border-red-600" 
            />
          </div>
          <div>
            <label className="block text-neutral-300 font-semibold mb-1">Phone Number</label>
            <input 
              type="tel" 
              required 
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="0911172074" 
              className="w-full bg-neutral-800 border border-neutral-700 p-2.5 text-white rounded focus:outline-none focus:border-red-600" 
            />
          </div>
          <div>
            <label className="block text-neutral-300 font-semibold mb-1">Preferred Check-in Date</label>
            <input 
              type="date" 
              required 
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full bg-neutral-800 border border-neutral-700 p-2.5 text-white rounded focus:outline-none focus:border-red-600" 
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-red-600 hover:bg-red-700 text-white font-serif uppercase tracking-widest py-3 font-bold mt-2 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Phone size={14} />
            <span>COPY DETAILS & CALL NOW</span>
          </button>

          {/* Direct Copy & Call Helper Options */}
          <div className="pt-3 border-t border-neutral-800 mt-4 space-y-2">
            <p className="text-[11px] text-neutral-400 text-center">Quick Copy & Contact Options:</p>
            
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCopySummary}
                className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 py-2 px-2 rounded text-[11px] font-medium flex items-center justify-center gap-1.5 transition-colors border border-neutral-700 cursor-pointer"
              >
                {copiedInfo ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                <span>{copiedInfo ? 'Details Copied!' : 'Copy Summary'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 py-2 px-2 rounded text-[11px] font-medium flex items-center justify-center gap-1.5 transition-colors border border-neutral-700 cursor-pointer"
              >
                {copiedPhone ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                <span>{copiedPhone ? 'Number Copied!' : 'Copy Number'}</span>
              </button>
            </div>

            <div className="text-center pt-1">
              <a 
                href="tel:+251911172074" 
                className="inline-flex items-center gap-1.5 text-red-400 hover:text-red-300 font-bold text-xs underline"
              >
                <Phone size={12} />
                <span>Call directly: 0911172074 (+251 911 172 074)</span>
              </a>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);

  const handleOpenBooking = () => {
    setSelectedRoom(null);
    setIsBookingOpen(true);
  };

  const handleSelectRoom = (room) => {
    setSelectedRoom(room);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans antialiased selection:bg-red-600 selection:text-white">
      <Header onOpenBooking={handleOpenBooking} />
      <main>
        <HeroSection onOpenBooking={handleOpenBooking} />
        <BrandIntroduction />
        <FeaturedAccommodations onSelectRoom={handleSelectRoom} />
        <AmenitiesShowcase />
      </main>
      <Footer />
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        selectedRoom={selectedRoom} 
      />
    </div>
  );
}