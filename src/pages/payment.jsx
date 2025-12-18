import React, { useState } from 'react';
import { CreditCard, Copy, Check, ArrowRight, AlertCircle, RefreshCcw, Landmark } from 'lucide-react';

export default function Payment() {
  const [baseAmount, setBaseAmount] = useState('');
  const [finalAmount, setFinalAmount] = useState(null);
  const [uniqueCode, setUniqueCode] = useState(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isRekCopied, setIsRekCopied] = useState(false);

  const REKENING_TUJUAN = {
    bank: "BRI",
    nomor: "013001002918561",
    nama: "Sekolah Tinggi Ilmu Syariah (STIS) Darul Ulum"
  };
  const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(number);
  };

  const handleInputChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    setBaseAmount(value);
  };

  const generatePayment = (e) => {
    e.preventDefault();
    if (!baseAmount || parseInt(baseAmount) <= 0) return;

    const randomCode = Math.floor(Math.random() * 999) + 1;
    const total = parseInt(baseAmount) + randomCode;
    setUniqueCode(randomCode);
    setFinalAmount(total);
    setIsCopied(false);
    setIsRekCopied(false);
  };

  const resetPayment = () => {
    setBaseAmount('');
    setFinalAmount(null);
    setUniqueCode(null);
    setIsCopied(false);
    setIsRekCopied(false);
  };

  const copyToClipboard = () => {
    if (!finalAmount) return;
    navigator.clipboard.writeText(finalAmount.toString());
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const copyRekening = () => {
    navigator.clipboard.writeText(REKENING_TUJUAN.nomor);
    setIsRekCopied(true);
    setTimeout(() => setIsRekCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
        
        <div className="bg-[#00663e] px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <CreditCard className="text-white h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Pembayaran</h2>
              <p className="text-[#a3e6cd] text-xs">Sistem Pembayaran Terintegrasi</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {!finalAmount ? (
            <form onSubmit={generatePayment} className="space-y-4 animate-fade-in-up">
              <div>
                <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
                  Nominal Pembayaran (Dasar)
                </label>
                <div className="relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-500 sm:text-sm">Rp</span>
                  </div>
                  <input
                    type="text"
                    name="amount"
                    id="amount"
                    className="focus:ring-[#00663e] focus:border-[#00663e] block w-full pl-10 pr-12 sm:text-lg border-gray-300 rounded-md py-3"
                    placeholder="0"
                    value={baseAmount ? parseInt(baseAmount).toLocaleString('id-ID') : ''}
                    onChange={handleInputChange}
                    autoComplete="off"
                    autoFocus
                  />
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  Masukkan nominal tanpa titik atau koma.
                </p>
              </div>

              <button
                type="submit"
                disabled={!baseAmount}
                className={`w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white transition-all
                  ${!baseAmount 
                    ? 'bg-gray-300 cursor-not-allowed' 
                    : 'bg-[#ddb800] hover:bg-[#c9a700] hover:shadow-md text-black'
                  }`}
              >
                Generate Kode Unik <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </form>
          ) : (
            <div className="bg-green-50 rounded-lg p-6 border border-green-100 animate-fade-in-up">
              
              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm mb-6 relative overflow-hidden">
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-1">
                  <Landmark size={14} /> Rekening Tujuan
                </p>
                <div className="flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                        <h4 className="font-bold text-gray-800 text-lg">{REKENING_TUJUAN.bank}</h4>
                        <p className="text-xs text-gray-500">Bank Rakyat Indonesia</p>
                    </div>
                    <button 
                        onClick={copyRekening}
                        className="text-xs text-[#00663e] hover:text-[#004d2e] flex items-center gap-1 bg-green-50 px-2 py-1 rounded transition-colors"
                    >
                        {isRekCopied ? <Check size={12} /> : <Copy size={12} />}
                        {isRekCopied ? "Disalin" : "Salin"}
                    </button>
                  </div>
                  <p className="text-xl font-mono font-bold text-gray-900 tracking-wide select-all">{REKENING_TUJUAN.nomor}</p>
                  <p className="text-xs text-gray-600 mt-1 italic break-words w-full">
                    a/n {REKENING_TUJUAN.nama}
                  </p>
                </div>
              </div>

              <div className="text-center mb-6">
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Total Transfer</p>
                <div className="flex flex-col items-center justify-center mt-2">
                  <h3 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                    {formatRupiah(finalAmount)}
                  </h3>
                  <span className="mt-2 inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800 border border-green-200">
                    Kode Unik: +{uniqueCode}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={copyToClipboard}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-transparent shadow-sm text-sm font-bold rounded-md text-white bg-[#00663e] hover:bg-[#005232] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00663e] transition-colors"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-5 w-5" />
                      <span>Nominal Berhasil Disalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-5 w-5" />
                      <span>Salin Total Nominal</span>
                    </>
                  )}
                </button>

                <button
                  onClick={resetPayment}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none transition-colors"
                >
                  <RefreshCcw className="h-4 w-4" />
                  Buat Pembayaran Baru
                </button>
              </div>

              <div className="mt-6 flex items-start gap-3 bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div className="text-xs text-yellow-800">
                  <p className="font-bold mb-1">Penting:</p>
                  <p>
                    Mohon transfer persis hingga <strong>3 digit terakhir</strong>. Kode unik ini digunakan untuk verifikasi otomatis pembayaran Anda.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
            <p className="text-xs text-center text-gray-400">
                Sistem Pembayaran Aman & Terpercaya UNISBA Blitar
            </p>
        </div>
      </div>
    </div>
  );
}