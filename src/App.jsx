import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { ArrowUp, MessageCircle } from 'lucide-react';

import TopBar from './components/TopBar';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800">
      <TopBar />
      <Header />
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <div className="fixed bottom-4 right-4 flex flex-col gap-3 z-50">
        <a 
            href="https://wa.me/6281132009922" 
            className="bg-[#26a69a] text-white p-3 rounded-full shadow-lg hover:scale-110 transition flex items-center justify-center"
            title="Hubungi Humas"
        >
            <MessageCircle size={24} />
        </a>
        {showScrollTop && (
            <button 
                onClick={scrollToTop}
                className="bg-[#ddb800] text-black p-3 rounded-full shadow-lg hover:scale-110 transition flex items-center justify-center"
            >
                <ArrowUp size={24} />
            </button>
        )}
      </div>
    </div>
  );
}
export default App;