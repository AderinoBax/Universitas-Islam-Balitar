import React from 'react';
import { Facebook, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#005938] text-gray-100 pt-12 pb-6 text-sm">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4 border-l-4 border-[#ddb800] pl-3">Social Media Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[#ddb800] flex items-center gap-2"><Facebook size={16}/> Facebook</a></li>
              <li><a href="#" className="hover:text-[#ddb800] flex items-center gap-2"><Instagram size={16}/> Instagram</a></li>
              <li><a href="#" className="hover:text-[#ddb800] flex items-center gap-2"><Youtube size={16}/> YouTube</a></li>
            </ul>
          </div>
          
          <div>
             <div className="mb-4">
                 <p className="italic text-gray-300 mb-4">"Menjadi perguruan tinggi unggul sebagai The Entrepreneurial University dengan menjunjung tinggi nilai-nilai islam pada tahun 2035"</p>
                 <a href="#" className="inline-block bg-[#ddb800] text-[#005938] px-4 py-2 rounded font-bold hover:bg-yellow-400 transition">
                     :: Support & Helpdesk ::
                 </a>
             </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4 border-l-4 border-[#ddb800] pl-3">Contact</h3>
            <p className="mb-2">Jalan Imam Bonjol Nomor 16, Jalan Majapahit Nomor 2-4, Sananwetan, Kota Blitar, Jawa Timur.</p>
            <p>Telepon: (0342) 813145</p>
            <p>Kode Pos: 66137</p>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4 border-l-4 border-[#ddb800] pl-3">External Link</h3>
            <ul className="space-y-1 text-xs text-gray-300">
               <li><a href="#" className="hover:text-[#ddb800]">Kemdiktisaintek</a></li>
               <li><a href="#" className="hover:text-[#ddb800]">LLDIKTI Wilayah VII</a></li>
               <li><a href="#" className="hover:text-[#ddb800]">PDDIKTI</a></li>
               <li><a href="#" className="hover:text-[#ddb800]">BAN-PT</a></li>
               <li><a href="#" className="hover:text-[#ddb800]">Sinta Kemdikbud</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#10a06e] pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <ul className="flex gap-4 mb-4 md:mb-0">
            <li><a href="#" className="hover:text-white">Aturan Penggunaan</a></li>
            <li><a href="#" className="hover:text-white">Hak Cipta</a></li>
            <li><a href="#" className="hover:text-white">Sitemap</a></li>
          </ul>
          <div className="text-center md:text-right">
            <p>Copyright © 2025 Universitas Islam Balitar</p>
            <p>Pusat Komunikasi Sistem Informasi dan Data Elektronik</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;