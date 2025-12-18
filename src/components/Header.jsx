import React from 'react';

const Header = () => {
  return (
    <header className="bg-white py-4 shadow-sm">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img 
            src="https://unisbablitar.ac.id/wp-content/uploads/2023/05/logo-universitas-islam-balitar-unisba-blitar-100x100-1.png" 
            alt="UNISBA Logo" 
            className="w-16 h-16 md:w-20 md:h-20"
          />
          <div>
            <h1 className="text-[#01754e] text-xl md:text-2xl font-bold font-serif leading-tight">
              Universitas Islam Balitar
            </h1>
            <p className="text-gray-600 text-sm md:text-base italic">The Real Entrepreneurial University</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;