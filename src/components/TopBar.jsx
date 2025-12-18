import React from 'react';
import { Phone, Mail, Facebook, Instagram, Youtube } from 'lucide-react';

const TopBar = () => {
  return (
    <div className="bg-[#005b41] text-white text-xs py-2">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-2">
        <div className="flex gap-4">
          <a href="tel:6281132009922" className="flex items-center gap-1 hover:text-yellow-400 transition">
            <Phone size={14} /> +6281132009922
          </a>
          <a href="mailto:spmb@unisbablitar.ac.id" className="flex items-center gap-1 hover:text-yellow-400 transition">
            <Mail size={14} /> spmb@unisbablitar.ac.id
          </a>
        </div>
        <div className="flex gap-4 items-center">
          <div className="flex gap-2 items-center border-l border-white/20 pl-4">
            <span>Seleksi Mahasiswa Baru:</span>
            <a href="#" className="font-bold underline hover:text-yellow-400">Sistem PMB</a>
          </div>
          <div className="flex gap-3">
            <a href="#" className="hover:text-yellow-400"><Facebook size={14} /></a>
            <a href="#" className="hover:text-yellow-400"><Instagram size={14} /></a>
            <a href="#" className="hover:text-yellow-400"><Youtube size={14} /></a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;