import { useState } from 'react';
import { X, Send } from 'lucide-react';
import Logo from './Logo';

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => setIsOpen(!isOpen);

  const whatsappUrl = "https://wa.me/393896379304";

  return (
    <div className="fixed right-6 bottom-6 z-[100] flex flex-col items-end">
      {/* Chat Popup */}
      {isOpen && (
        <div className="mb-4 w-[340px] md:w-[380px] bg-white rounded-[20px] shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-[#25d366] p-6 text-white relative">
            <button 
              onClick={toggleChat}
              className="absolute top-4 right-4 hover:bg-black/10 rounded-full p-1 transition-colors"
            >
              <X size={20} />
            </button>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center p-1 relative shadow-sm">
                <div className="w-full h-full overflow-hidden flex items-center justify-center bg-white rounded-full">
                  <Logo size="h-10" color="#343F4A" layout="vertical" />
                </div>
                <div className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-[#25d366] border-2 border-white rounded-full" />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">Enna Chiusure</h3>
                <p className="text-white/80 text-sm">Ufficio vendite</p>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="bg-[#e5ddd5] p-5 min-h-[140px] relative">
            <div className="absolute inset-0 opacity-[0.06] pointer-events-none" 
                 style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
            
            <div className="relative z-10 bg-white p-4 rounded-xl rounded-tl-none shadow-sm max-w-[85%] animate-in zoom-in-95 duration-500">
              <p className="text-[#303030] text-[15px] leading-relaxed">
                👋 Ciao! Scrivimi per qualsiasi info, Risponderemo in 5 minuti
              </p>
              <p className="text-black/40 text-[11px] mt-1 text-right">alcuni secondi fa</p>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 bg-white">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#25d366] hover:bg-[#20bd5a] text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 shadow-md"
            >
              <Send size={18} fill="currentColor" />
              START CHAT
            </a>
          </div>
        </div>
      )}

      {/* Main Button */}
      <button
        onClick={toggleChat}
        aria-label={isOpen ? "Chiudi chat" : "Contatta Enna Chiusure su WhatsApp"}
        className={`w-18 h-18 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-90 ${
          isOpen ? 'bg-white text-gray-500' : 'bg-[#25d366] text-white'
        }`}
        style={{ 
          width: '72px', 
          height: '72px',
          boxShadow: isOpen ? '0 10px 25px rgba(0,0,0,0.1)' : '0 10px 24px rgba(37,211,102,0.4)' 
        }}
      >
        {isOpen ? (
          <X size={36} />
        ) : (
          <svg
            viewBox="0 0 32 32"
            fill="white"
            xmlns="http://www.w3.org/2000/svg"
            className="w-10 h-10"
            aria-hidden="true"
          >
            <path d="M16 .5C7.44.5.5 7.44.5 16c0 2.85.75 5.52 2.06 7.84L.5 31.5l7.87-2.06A15.44 15.44 0 0016 31.5C24.56 31.5 31.5 24.56 31.5 16S24.56.5 16 .5zm0 28.27a12.7 12.7 0 01-6.48-1.77l-.46-.28-4.67 1.22 1.25-4.56-.3-.47A12.73 12.73 0 1116 28.77zm7-9.12c-.38-.19-2.26-1.12-2.61-1.24-.35-.13-.61-.19-.87.19-.26.38-1 1.24-1.22 1.5-.23.26-.45.29-.83.1a10.4 10.4 0 01-3.07-1.9 11.6 11.6 0 01-2.13-2.65c-.22-.38 0-.59.17-.77.17-.17.38-.45.57-.67.19-.23.25-.38.38-.64.13-.26.06-.48-.03-.67-.1-.19-.87-2.1-1.19-2.88-.31-.76-.63-.66-.87-.67H9.5c-.26 0-.67.1-1.02.48s-1.34 1.31-1.34 3.2 1.37 3.71 1.56 3.97c.19.26 2.7 4.12 6.54 5.78.91.39 1.63.63 2.18.8.92.29 1.75.25 2.41.15.74-.11 2.26-.92 2.58-1.82.32-.9.32-1.67.22-1.82-.09-.16-.35-.25-.73-.44z" />
          </svg>
        )}
      </button>
    </div>
  );
}
