import React, { useState } from 'react';
import { Menu, X, ChevronDown, Search } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const menuItems = [
    { title: "Beranda", link: "/" },
    { 
      title: "Profil", 
      submenu: ["Sambutan Rektor", "Visi dan Misi", "Sejarah", "Struktur Organisasi", "Akreditasi", "Prestasi"] 
    },
    { 
      title: "Akademik", 
      submenu: ["Pendaftaran Mahasiswa Baru", "Program Sarjana S1", "Program Magister", "Kalender Akademik", "E-Learning"] 
    },
    { 
      title: "Kemahasiswaan", 
      submenu: ["BEM", "DPM", "UKM", "Beasiswa", "Portal Alumni"] 
    },
    { 
      title: "Fakultas", 
      submenu: ["Pertanian & Peternakan", "Hukum", "Teknik & Informatika", "Ilmu Sosial & Politik", "Ekonomi", "FKIP", "Agama Islam"] 
    },
    { 
      title: "Organisasi", 
      submenu: ["BPM", "LPPM", "Perpustakaan", "Laboratorium"] 
    },
    { 
      title: "Publikasi", 
      submenu: ["E-Journal", "Repository", "Berita"] 
    },
    { 
      title: "Layanan", 
      submenu: ["Fasilitas Umum", "Layanan PPKPT"] 
    },
  ];

  return (
    <nav className="bg-[#00663e] text-white sticky top-0 z-50 border-t border-[#068443]">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-12">
          <div className="hidden lg:flex gap-1 h-full">
            {menuItems.map((item, index) => (
              <div 
                key={index} 
                className="relative group h-full flex items-center"
                onMouseEnter={() => setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a 
                  href={item.link || "#"} 
                  className="px-3 py-2 text-sm font-medium hover:bg-[#068443] flex items-center gap-1 transition-colors h-full"
                >
                  {item.title}
                  {item.submenu && <ChevronDown size={12} />}
                </a>
                
                {item.submenu && activeDropdown === index && (
                  <div className="absolute top-full left-0 bg-white text-gray-800 shadow-lg min-w-[220px] py-2 border-t-2 border-[#ddb800]">
                    {item.submenu.map((sub, subIndex) => (
                      <a key={subIndex} href="#" className="block px-4 py-2 text-sm hover:bg-gray-100 hover:text-[#00663e]">
                        {sub}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <button 
            className="lg:hidden flex items-center gap-2 px-2 py-1 border border-white/30 rounded"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
            <span className="text-sm font-bold">MENU</span>
          </button>

          <button className="p-2 hover:bg-[#068443] transition hidden lg:block">
            <Search size={18} />
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-[#005b41] border-t border-white/10">
          {menuItems.map((item, index) => (
            <div key={index} className="border-b border-white/10">
              <button 
                className="w-full text-left px-4 py-3 text-sm font-medium flex justify-between items-center"
                onClick={() => setActiveDropdown(activeDropdown === index ? null : index)}
              >
                {item.title}
                {item.submenu && <ChevronDown size={14} className={`transform ${activeDropdown === index ? 'rotate-180' : ''}`} />}
              </button>
              {item.submenu && activeDropdown === index && (
                <div className="bg-[#004d37] py-2">
                  {item.submenu.map((sub, subIndex) => (
                    <a key={subIndex} href="#" className="block px-8 py-2 text-xs text-gray-200 hover:text-white">
                      {sub}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;