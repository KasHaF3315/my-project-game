import { User, Mail, Hash, AlertCircle, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import boyIllustration from '@/assets/6c810de1bdbd8e10d005127c0af3c4614babe691.png';
import { api } from '@/lib/api';

interface ParentRegisterPageProps {
  onBack: () => void;
  onSwitchToLogin: () => void;
  onRegister: (parentData: any, childData: any, loginCode: string) => void;
}

export function ParentRegisterPage({ onBack, onSwitchToLogin, onRegister }: ParentRegisterPageProps) {
  const [parentName, setParentName] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!parentName.trim()) {
      setError('Please enter your full name');
      return;
    }
    if (!parentEmail.trim()) {
      setError('Please enter your email address');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(parentEmail)) {
      setError('Please enter a valid email address');
      return;
    }
    if (!password.trim()) {
      setError('Please enter a password');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (!childName.trim()) {
      setError("Please enter your child's name");
      return;
    }
    if (!childAge || parseInt(childAge, 10) < 1 || parseInt(childAge, 10) > 18) {
      setError('Please enter a valid age (1-18)');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const d = await api.parentRegister({
        parentName: parentName.trim(),
        parentEmail: parentEmail.trim(),
        password,
        childName: childName.trim(),
        childAge: childAge.trim(),
      });
      onRegister(d.parent, d.child, d.loginCode);
    } catch (e: any) {
      setError(e?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[280px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[420px] bg-[#6ca9d8] rounded-2xl sm:rounded-[28px] shadow-2xl relative overflow-hidden max-h-[95vh] overflow-y-auto">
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
      <div className="m-3 sm:m-4 bg-[#5ba3d4] rounded-xl sm:rounded-[24px] overflow-hidden relative">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 w-10 h-10 bg-white/20 hover:bg-white/30 active:scale-95 rounded-full flex items-center justify-center transition-all min-h-[44px] min-w-[44px]"
        >
          <ArrowLeft className="w-5 h-5 text-white" strokeWidth={2.5} />
        </button>

        {/* More decorative elements */}
        <div className="absolute top-20 sm:top-24 left-3 sm:left-4 w-8 h-5 sm:w-10 sm:h-6 bg-[#4a9fd0]/30 rounded-full"></div>
        <div className="absolute top-24 sm:top-28 left-6 sm:left-8 w-6 h-4 sm:w-8 sm:h-5 bg-[#4a9fd0]/30 rounded-full"></div>
        <div className="absolute top-20 sm:top-24 right-3 sm:right-4 w-10 h-5 sm:w-12 sm:h-6 bg-[#4a9fd0]/30 rounded-full"></div>
        <div className="absolute top-24 sm:top-28 right-6 sm:right-8 w-8 h-4 sm:w-10 sm:h-5 bg-[#4a9fd0]/30 rounded-full"></div>

        {/* Cartoon Character - smaller on mobile to fit long form */}
        <div className="w-full pt-10 sm:pt-12 pb-0.5 sm:pb-2 flex justify-center relative z-10">
          <img 
            src={boyIllustration} 
            alt="Register" 
            className="w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain drop-shadow-lg"
          />
        </div>

        {/* Content */}
        <div className="px-4 sm:px-6 pb-4 sm:pb-6 relative z-10">
          <h1 className="text-white text-center text-lg sm:text-xl md:text-2xl font-bold mb-1">
            Parent Registration
          </h1>
          <p className="text-white/90 text-center text-xs sm:text-sm mb-3 sm:mb-5">
            Register to create an account for your child
          </p>

          {/* Parent's Full Name */}
          <div className="mb-2 sm:mb-3">
            <label className="block text-white/90 text-xs mb-1.5 px-1">Parent's Full Name</label>
            <div className="flex items-center bg-white rounded-lg sm:rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 gap-2 sm:gap-3 min-h-[44px]">
              <User className="w-4 h-4 text-gray-400 flex-shrink-0" strokeWidth={2} />
              <input
                type="text"
                placeholder="Enter your full name"
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                className="flex-1 min-w-0 bg-transparent border-none outline-none text-gray-700 placeholder:text-gray-400 text-sm"
              />
            </div>
          </div>

          {/* Parent's Email */}
          <div className="mb-2 sm:mb-3">
            <label className="block text-white/90 text-xs mb-1.5 px-1">Parent's Email</label>
            <div className="flex items-center bg-white rounded-lg sm:rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 gap-2 sm:gap-3 min-h-[44px]">
              <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" strokeWidth={2} />
              <input
                type="email"
                placeholder="Enter email@example.com"
                value={parentEmail}
                onChange={(e) => setParentEmail(e.target.value)}
                className="flex-1 min-w-0 bg-transparent border-none outline-none text-gray-700 placeholder:text-gray-400 text-sm"
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-2 sm:mb-3">
            <label className="block text-white/90 text-xs mb-1.5 px-1">Password</label>
            <div className="flex items-center bg-white rounded-lg sm:rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 gap-2 sm:gap-3 min-h-[44px]">
              <Hash className="w-4 h-4 text-gray-400 flex-shrink-0" strokeWidth={2} />
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="flex-1 min-w-0 bg-transparent border-none outline-none text-gray-700 placeholder:text-gray-400 text-sm"
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="mb-2 sm:mb-3">
            <label className="block text-white/90 text-xs mb-1.5 px-1">Confirm Password</label>
            <div className="flex items-center bg-white rounded-lg sm:rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 gap-2 sm:gap-3 min-h-[44px]">
              <Hash className="w-4 h-4 text-gray-400 flex-shrink-0" strokeWidth={2} />
              <input
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="flex-1 min-w-0 bg-transparent border-none outline-none text-gray-700 placeholder:text-gray-400 text-sm"
              />
            </div>
          </div>

          {/* Child's Name */}
          <div className="mb-2 sm:mb-3">
            <label className="block text-white/90 text-xs mb-1.5 px-1">Child's Name</label>
            <div className="flex items-center bg-white rounded-lg sm:rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 gap-2 sm:gap-3 min-h-[44px]">
              <User className="w-4 h-4 text-gray-400 flex-shrink-0" strokeWidth={2} />
              <input
                type="text"
                placeholder="Enter child's name"
                value={childName}
                onChange={(e) => setChildName(e.target.value)}
                className="flex-1 min-w-0 bg-transparent border-none outline-none text-gray-700 placeholder:text-gray-400 text-sm"
              />
            </div>
          </div>

          {/* Child's Age */}
          <div className="mb-3 sm:mb-4">
            <label className="block text-white/90 text-xs mb-1.5 px-1">Child's Age</label>
            <div className="flex items-center bg-white rounded-lg sm:rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 gap-2 sm:gap-3 min-h-[44px]">
              <Hash className="w-4 h-4 text-gray-400 flex-shrink-0" strokeWidth={2} />
              <input
                type="text"
                inputMode="numeric"
                placeholder="Age (1-18)"
                value={childAge}
                onChange={(e) => {
                  const value = e.target.value.replace(/[^0-9]/g, '');
                  if (value === '' || (parseInt(value) >= 1 && parseInt(value) <= 18)) {
                    setChildAge(value);
                  }
                }}
                maxLength={2}
                className="flex-1 min-w-0 bg-transparent border-none outline-none text-gray-700 placeholder:text-gray-400 text-sm"
              />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-2.5 sm:mb-3 bg-red-500/20 border border-red-400 rounded-lg sm:rounded-xl px-3 py-2 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-200 flex-shrink-0 mt-0.5" />
              <p className="text-red-100 text-xs break-words">{error}</p>
            </div>
          )}

          {/* Register Button */}
          <button 
            onClick={handleRegister}
            disabled={loading}
            className="w-full bg-[#f37835] hover:bg-[#e86925] active:scale-[0.98] disabled:opacity-70 text-white rounded-xl py-3 sm:py-3.5 mb-3 sm:mb-4 transition-all shadow-md font-semibold min-h-[44px] text-sm sm:text-base"
          >
            {loading ? 'Registering…' : 'Register'}
          </button>

          {/* Login Link */}
          <p className="text-center text-white/90 text-xs sm:text-sm">
            Already have an account?{' '}
            <button 
              onClick={onSwitchToLogin}
              className="underline hover:text-white transition-colors cursor-pointer font-semibold"
            >
              Login
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}