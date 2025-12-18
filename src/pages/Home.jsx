import React, { useState, useEffect } from 'react';

// --- Local Page Components ---

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      img: "https://unisbablitar.ac.id/wp-content/uploads/2025/05/Entrepreneur.jpg",
      title: "Entrepreneurial University",
      desc: "Membentuk entrepreneur yang tangguh"
    },
    {
      img: "https://unisbablitar.ac.id/wp-content/uploads/2025/05/Ajeeknya.jpg",
      title: "Berwawasan Global",
      desc: "Mengenal isu-isu berskala internasional"
    },
    {
      img: "https://unisbablitar.ac.id/wp-content/uploads/2025/05/Local-Pride.jpg",
      title: "Pride of Local Culture",
      desc: "Bangga terhadap kebudayaan daerah"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[300px] md:h-[500px] w-full overflow-hidden bg-gray-200">
      {slides.map((slide, index) => (
        <div 
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
        >
          <img src={slide.img} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute bottom-10 left-0 right-0 text-center">
            <div className="bg-black/50 inline-block px-6 py-4 rounded-lg backdrop-blur-sm max-w-[90%]">
              <h2 className="text-white text-xl md:text-3xl font-bold mb-1">{slide.title}</h2>
              <p className="text-gray-200 text-sm md:text-lg">{slide.desc}</p>
            </div>
          </div>
        </div>
      ))}
      
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-3 h-3 rounded-full ${idx === currentSlide ? 'bg-[#ddb800]' : 'bg-white/50 hover:bg-[#ddb800]'}`}
          />
        ))}
      </div>
    </div>
  );
};

const NewsCard = ({ image, title, link }) => (
  <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition group h-full flex flex-col">
    <div className="relative overflow-hidden aspect-[4/3]">
      <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
    </div>
    <div className="p-4 flex-1 flex flex-col justify-between">
      <h3 className="text-[#006400] font-semibold text-sm md:text-base leading-snug hover:text-[#60a764] transition">
        <a href={link}>{title}</a>
      </h3>
      <a href={link} className="text-xs text-gray-500 mt-3 inline-block hover:text-[#ddb800]">Baca Selengkapnya &rarr;</a>
    </div>
  </div>
);

const SectionTitle = ({ children }) => (
  <div className="text-center mb-8">
    <h2 className="text-2xl md:text-3xl font-bold text-[#006400] font-serif inline-block border-b-2 border-[#ddb800] pb-2">
      {children}
    </h2>
  </div>
);

const PartnerSlider = () => {
    const partners = [
        "https://unisbablitar.ac.id/wp-content/uploads/2025/11/TAB-1-300x171.png",
        "https://unisbablitar.ac.id/wp-content/uploads/2025/11/Untitled-1-300x171.png",
        "https://unisbablitar.ac.id/wp-content/uploads/2025/11/Deltech-300x171.png",
        "https://unisbablitar.ac.id/wp-content/uploads/2025/11/sharda-300x171.png",
        "https://unisbablitar.ac.id/wp-content/uploads/2025/11/ajeeknya-1-300x171.png",
        "https://unisbablitar.ac.id/wp-content/uploads/2025/11/MMU-300x171.png",
        "https://unisbablitar.ac.id/wp-content/uploads/2025/11/UTM-300x171.png"
    ];

    return (
        <div className="bg-gray-50 py-10 overflow-hidden">
            <div className="container mx-auto px-4">
                <SectionTitle>Our International Partners</SectionTitle>
                <div className="flex gap-8 overflow-x-auto pb-4 no-scrollbar items-center">
                    {partners.map((src, i) => (
                        <div key={i} className="flex-shrink-0 w-40 grayscale hover:grayscale-0 transition duration-300 opacity-70 hover:opacity-100">
                            <img src={src} alt={`Partner ${i}`} className="w-full h-auto" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

// --- Main Page Component ---

export default function Home() {
  const newsData = [
    { title: "LPPM UNISBA Blitar Dorong Peningkatan Kualitas Proposal Dosen", img: "https://unisbablitar.ac.id/wp-content/uploads/2025/12/IMG_0269-1-768x512.jpg", date: "Dec 2025" },
    { title: "Asesmen Lapangan Tandai Pembukaan Prodi Baru Magister", img: "https://unisbablitar.ac.id/wp-content/uploads/2025/12/IMG_0080-1-768x512.jpg", date: "Dec 2025" },
    { title: "UNISBA Blitar Beri Penghargaan kepada Wisudawan Berprestasi", img: "https://unisbablitar.ac.id/wp-content/uploads/2025/11/1764305055096-768x512.jpg", date: "Nov 2025" },
    { title: "UNISBA Blitar Gelar Wisuda ke-XX, Cetak 701 Lulusan", img: "https://unisbablitar.ac.id/wp-content/uploads/2025/11/wisuda-768x512.jpg", date: "Nov 2025" },
  ];

  return (
    <>
        <HeroSlider />

        {/* Section: Proudly Present */}
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-10">
                <h2 className="font-serif text-3xl text-[#006400] italic">Proudly Present</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-100">
                <div>
                     <img 
                        src="https://unisbablitar.ac.id/wp-content/uploads/2025/10/Untitled-2.png" 
                        alt="Featured" 
                        className="w-full h-auto rounded-lg shadow-md"
                    />
                </div>
                <div>
                    <img 
                        src="https://unisbablitar.ac.id/wp-content/uploads/2025/10/Untitled-3-5.png"
                        alt="Poster"
                        className="w-full h-auto rounded-lg"
                    />
                </div>
            </div>
        </div>

        {/* Section: Visi Misi */}
        <div className="bg-[#f9f9f9] py-12">
            <div className="container mx-auto px-4 text-center">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-[#006400] font-serif mb-2">Visi</h2>
                    <p className="text-lg md:text-xl text-[#006400] font-serif max-w-3xl mx-auto italic">
                        "Menjadi perguruan tinggi yang unggul sebagai The Entrepreneurial University dengan menjunjung tinggi nilai-nilai Islam pada 2035"
                    </p>
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-[#006400] font-serif mb-2">Misi</h2>
                    <p className="text-lg md:text-xl text-[#006400] font-serif max-w-3xl mx-auto italic">
                        "Menyelenggarakan pendidikan dan pembelajaran untuk menghasilkan lulusan yang mampu menguasai IPTEK, berjiwa intrapreneur atau entrepreneur, berwawasan internasional, berkarakter Islami"
                    </p>
                </div>
            </div>
        </div>

        {/* Section: Videos */}
        <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
                    <iframe 
                        className="w-full h-full"
                        src="https://www.youtube.com/embed/R045paCMmPw" 
                        title="YouTube video player" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                    ></iframe>
                </div>
                <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
                    <iframe 
                        className="w-full h-full"
                        src="https://www.youtube.com/embed/wrchWjnFdBo" 
                        title="YouTube video player" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                    ></iframe>
                </div>
            </div>
        </div>

        {/* Section: Info Hari Ini */}
        <div className="container mx-auto px-4 py-12 border-t border-gray-200">
            <SectionTitle>Info Hari Ini:</SectionTitle>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {newsData.map((news, idx) => (
                    <NewsCard key={idx} image={news.img} title={news.title} link="#" />
                ))}
            </div>
            <div className="text-center mt-8">
                <button className="bg-[#317d51] text-white px-8 py-3 rounded-full hover:bg-[#286642] transition font-medium shadow-lg">
                    Selengkapnya &gt;&gt;
                </button>
            </div>
        </div>

        {/* Section: Tagline */}
        <div className="bg-gray-100 py-8">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-2xl md:text-4xl font-bold text-[#295d46] font-serif">
                    We are The Entrepreneur University
                </h2>
            </div>
        </div>

        <PartnerSlider />
    </>
  );
}