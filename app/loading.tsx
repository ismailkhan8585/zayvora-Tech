import Image from 'next/image';

export default function LoadingPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#371c52] text-white overflow-hidden relative">
      {/* Background decorations */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-[#7b2fbe]/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#b5cc00]/10 rounded-full blur-3xl"></div>
      
      <div className="flex flex-col items-center gap-6 p-10 rounded-3xl shadow-2xl border border-white/10 bg-white/5 backdrop-blur-md relative z-10 w-full max-w-md mx-4">
        
        {/* Logo Container */}
        <div className="w-20 h-20 bg-gradient-to-br from-[#b5cc00] to-[#7b2fbe] rounded-2xl flex items-center justify-center shadow-lg relative animate-pulse">
          <Image 
            src="/logo.png" 
            alt="Zayvora Tech" 
            width={48} 
            height={48} 
            className="object-contain" 
            priority
          />
        </div>

        {/* Loading Spinner */}
        <div className="relative mt-2">
          <div className="h-12 w-12 rounded-full border-4 border-white/10"></div>
          <div className="h-12 w-12 rounded-full border-4 border-[#b5cc00] border-t-transparent animate-spin absolute top-0 left-0"></div>
        </div>

        {/* Text Content */}
        <div className="text-center mt-2">
          <h1 className="text-2xl font-bold tracking-wide text-white mb-1">
            Zayvora Tech
          </h1>
          <p className="text-[#b5cc00] font-medium text-sm tracking-widest uppercase mb-4">
            Innovating Tomorrow, Today
          </p>
          <p className="text-white/60 text-sm leading-relaxed max-w-[280px] mx-auto">
            Loading cutting-edge IT solutions and digital transformation services......
          </p>
        </div>
        
      </div>
    </main>
  );
}
