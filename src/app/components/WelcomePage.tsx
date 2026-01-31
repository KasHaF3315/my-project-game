import { Users, User } from 'lucide-react';
import boyIllustration from '@/assets/6c810de1bdbd8e10d005127c0af3c4614babe691.png';

interface WelcomePageProps {
  onSelectRole: (role: 'parent' | 'child' | 'admin') => void;
}

export function WelcomePage({ onSelectRole }: WelcomePageProps) {
  return (
    <div className="w-full max-w-[280px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[420px] bg-[#6ca9d8] rounded-2xl sm:rounded-[28px] shadow-2xl relative overflow-hidden">
      {/* Decorative clouds */}
      <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex gap-1.5 sm:gap-2">
        <div className="w-5 h-2.5 sm:w-6 sm:h-3 bg-white/20 rounded-full"></div>
        <div className="w-3 h-2 sm:w-4 sm:h-2.5 bg-white/20 rounded-full"></div>
      </div>
      <div className="absolute top-3 right-3 sm:top-4 sm:right-4 flex gap-1.5 sm:gap-2">
        <div className="w-3 h-2 sm:w-4 sm:h-2.5 bg-white/20 rounded-full"></div>
        <div className="w-5 h-2.5 sm:w-6 sm:h-3 bg-white/20 rounded-full"></div>
      </div>

      {/* Inner card */}
      <div className="m-3 sm:m-4 bg-[#5ba3d4] rounded-xl sm:rounded-[24px] overflow-hidden">
        {/* More decorative elements */}
        <div className="absolute top-20 sm:top-24 left-3 sm:left-4 w-8 h-5 sm:w-10 sm:h-6 bg-[#4a9fd0]/30 rounded-full"></div>
        <div className="absolute top-24 sm:top-28 left-6 sm:left-8 w-6 h-4 sm:w-8 sm:h-5 bg-[#4a9fd0]/30 rounded-full"></div>
        <div className="absolute top-20 sm:top-24 right-3 sm:right-4 w-10 h-5 sm:w-12 sm:h-6 bg-[#4a9fd0]/30 rounded-full"></div>
        <div className="absolute top-24 sm:top-28 right-6 sm:right-8 w-8 h-4 sm:w-10 sm:h-5 bg-[#4a9fd0]/30 rounded-full"></div>

        {/* Cartoon Character */}
        <div className="w-full pt-8 sm:pt-12 pb-1 sm:pb-2 flex justify-center relative z-10">
          <img 
            src={boyIllustration} 
            alt="Welcome" 
            className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 object-contain drop-shadow-lg"
          />
        </div>

        {/* Content */}
        <div className="px-4 sm:px-6 pb-4 sm:pb-6 relative z-10">
          <h1 className="text-white text-center text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-1.5 sm:mb-2">
            Welcome to CyberQuest!
          </h1>
          <p className="text-white/90 text-center text-xs sm:text-sm md:text-base mb-4 sm:mb-6">
            Are you a parent or a child?
          </p>

          {/* I'm a Parent Button */}
          <button
            onClick={() => onSelectRole('parent')}
            className="w-full bg-[#f37835] hover:bg-[#e86925] active:scale-[0.98] text-white rounded-xl sm:rounded-2xl py-3 sm:py-3.5 mb-2.5 sm:mb-3 transition-all shadow-md font-semibold flex items-center justify-center gap-2 text-sm sm:text-base min-h-[44px]"
          >
            <Users className="w-5 h-5 flex-shrink-0" strokeWidth={2.5} />
            I'm a Parent
          </button>

          {/* I'm a Child Button */}
          <button
            onClick={() => onSelectRole('child')}
            className="w-full bg-white hover:bg-gray-50 active:scale-[0.98] text-[#5ba3d4] rounded-xl sm:rounded-2xl py-3 sm:py-3.5 mb-4 sm:mb-6 transition-all shadow-md font-semibold flex items-center justify-center gap-2 text-sm sm:text-base min-h-[44px]"
          >
            <User className="w-5 h-5 flex-shrink-0" strokeWidth={2.5} />
            I'm a Child
          </button>

          {/* Admin Access Link */}
          <button
            onClick={() => onSelectRole('admin')}
            className="w-full text-white/80 hover:text-white text-xs sm:text-sm transition-colors underline py-2 min-h-[44px] flex items-center justify-center"
          >
            Admin Access
          </button>
        </div>
      </div>
    </div>
  );
}
