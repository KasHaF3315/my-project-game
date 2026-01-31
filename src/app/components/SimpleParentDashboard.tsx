import { LayoutDashboard, TrendingUp, Bell, FileText, Search, Settings, Award, CheckCircle, Sparkles, Menu, X, LogOut, ChevronDown, Eye, Hash } from 'lucide-react';
import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { ProgressReportModal, ProgressReportData } from './ProgressReportModal';

interface SimpleParentDashboardProps {
  parentData?: any;
  onSignOut?: () => void;
}

export function SimpleParentDashboard({ parentData, onSignOut }: SimpleParentDashboardProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [childData, setChildData] = useState<any>(null);
  const [childProgress, setChildProgress] = useState({
    completedLevels: 0,
    currentLevel: 1,
    currentModule: 'Password Castle',
    totalScore: 0,
    accuracy: 0,
    completedLevelsArray: [] as number[],
  });
  const [showLoginCode, setShowLoginCode] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportData, setReportData] = useState<ProgressReportData | null>(null);

  // Load children and progress from API
  useEffect(() => {
    if (!parentData?.id) return;
    (async () => {
      try {
        const children = await api.getParentChildren();
        const c = children?.[0];
        if (!c) return;
        setChildData(c);
        const progress = await api.getChildProgress(c.id);
        const arr = progress?.completedLevels || [];
        const count = arr.length;
        setChildProgress({
          completedLevels: count,
          currentLevel: count < 5 ? count + 1 : 5,
          currentModule: 'Password Castle',
          totalScore: count * 100,
          accuracy: count > 0 ? 85 : 0,
          completedLevelsArray: arr,
        });
      } catch {
        setChildData(null);
      }
    })();
  }, [parentData]);

  // Generate progress report data
  const generateProgressReport = (): ProgressReportData => {
    if (!childData) {
      return {
        childName: 'Unknown',
        childAge: 0,
        completedLevels: [],
        totalScore: 0,
        accuracy: 0,
        gamesPlayed: [],
        totalTimeSpent: 0,
        strengths: [],
        areasForImprovement: [],
        recommendations: [],
        reportDate: new Date().toISOString(),
      };
    }

    const completedLevels = childProgress.completedLevelsArray || [];
    
    // Password Castle game levels
    const passwordCastleLevels = [
      { level: 1, title: 'The Broken Gate', completed: completedLevels.includes(1), score: completedLevels.includes(1) ? 100 : 0, attempts: completedLevels.includes(1) ? 1 : 0, timeSpent: '5 min' },
      { level: 2, title: 'The Trick of Numbers', completed: completedLevels.includes(2), score: completedLevels.includes(2) ? 100 : 0, attempts: completedLevels.includes(2) ? 1 : 0, timeSpent: '6 min' },
      { level: 3, title: 'The Secret Chamber', completed: completedLevels.includes(3), score: completedLevels.includes(3) ? 100 : 0, attempts: completedLevels.includes(3) ? 1 : 0, timeSpent: '7 min' },
      { level: 4, title: 'The Hacker\'s Storm', completed: completedLevels.includes(4), score: completedLevels.includes(4) ? 100 : 0, attempts: completedLevels.includes(4) ? 1 : 0, timeSpent: '8 min' },
      { level: 5, title: 'The Royal Vault', completed: completedLevels.includes(5), score: completedLevels.includes(5) ? 100 : 0, attempts: completedLevels.includes(5) ? 1 : 0, timeSpent: '10 min' },
    ];

    const passwordCastleCompleted = completedLevels.length;
    const passwordCastleStatus = 
      passwordCastleCompleted === 0 ? 'not-started' : 
      passwordCastleCompleted === 5 ? 'completed' : 
      'in-progress';

    const gamesPlayed = [
      {
        gameName: 'Password Castle',
        levels: passwordCastleLevels,
        totalLevels: 5,
        completed: passwordCastleCompleted,
        status: passwordCastleStatus,
      },
      {
        gameName: 'Scam Safari',
        levels: [],
        totalLevels: 5,
        completed: 0,
        status: 'not-started' as const,
      },
      {
        gameName: 'Cyberbully Battle',
        levels: [],
        totalLevels: 5,
        completed: 0,
        status: 'not-started' as const,
      },
      {
        gameName: 'Privacy Village',
        levels: [],
        totalLevels: 5,
        completed: 0,
        status: 'not-started' as const,
      },
    ];

    // Calculate strengths
    const strengths: string[] = [];
    if (completedLevels.length > 0) {
      strengths.push(`Shows strong interest in learning cybersecurity concepts`);
    }
    if (completedLevels.length >= 3) {
      strengths.push(`Demonstrates excellent perseverance and determination`);
    }
    if (completedLevels.length >= 5) {
      strengths.push(`Mastered Password Castle - Excellent understanding of password security!`);
    }
    if (completedLevels.includes(2)) {
      strengths.push(`Good analytical skills in identifying numeric patterns in passwords`);
    }
    if (completedLevels.includes(3)) {
      strengths.push(`Understanding of special characters and password complexity`);
    }

    // Areas for improvement
    const areasForImprovement: string[] = [];
    if (completedLevels.length < 5) {
      areasForImprovement.push(`Continue working through Password Castle to build a solid foundation`);
    }
    if (completedLevels.length === 5) {
      areasForImprovement.push(`Explore other game modules to broaden cybersecurity knowledge`);
    }
    if (completedLevels.length < 3) {
      areasForImprovement.push(`Practice identifying strong vs weak passwords more frequently`);
    }

    // Recommendations
    const recommendations: string[] = [];
    if (completedLevels.length === 0) {
      recommendations.push(`Encourage ${childData.name} to start with Password Castle - it's a great introduction to password security`);
      recommendations.push(`Set aside 15-20 minutes for learning sessions to maintain focus`);
    } else if (completedLevels.length < 5) {
      recommendations.push(`Celebrate progress and encourage ${childData.name} to complete Password Castle`);
      recommendations.push(`Discuss real-world examples of password security at home`);
    } else {
      recommendations.push(`Excellent work! Explore Scam Safari to learn about online scams and phishing`);
      recommendations.push(`Apply Password Castle learnings by creating strong passwords together for family accounts`);
    }
    recommendations.push(`Have regular discussions about online safety and cybersecurity`);
    recommendations.push(`Encourage ${childData.name} to share what they learn in each level`);

    const totalTimeSpent = completedLevels.length * 7; // Approximate 7 minutes per level

    return {
      childName: childData.name,
      childAge: childData.age,
      completedLevels: completedLevels,
      totalScore: completedLevels.length * 100,
      accuracy: completedLevels.length > 0 ? 85 : 0,
      gamesPlayed,
      totalTimeSpent,
      strengths: strengths.length > 0 ? strengths : ['Getting started on their cybersecurity learning journey!'],
      areasForImprovement,
      recommendations,
      reportDate: new Date().toISOString(),
    };
  };

  return (
    <div className="min-h-screen w-full flex bg-gray-50 overflow-x-hidden">
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar Navigation */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-gradient-to-b from-[#2d5a8a] to-[#1e3a5f] text-white flex flex-col flex-shrink-0
        transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Close button for mobile */}
        <button 
          className="lg:hidden absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors"
          onClick={() => setIsSidebarOpen(false)}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Logo and App Name */}
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <span className="text-[#2d5a8a] text-lg">🛡️</span>
          </div>
          <span className="text-xl font-bold">CyberQuest</span>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 pt-8">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/10 text-white mb-2 hover:bg-white/20 transition-colors">
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 mb-2 hover:bg-white/10 transition-colors">
            <TrendingUp className="w-5 h-5" />
            <span>Insights</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 mb-2 hover:bg-white/10 transition-colors">
            <Bell className="w-5 h-5" />
            <span>Notifications</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 mb-2 hover:bg-white/10 transition-colors">
            <FileText className="w-5 h-5" />
            <span>Reports</span>
          </button>
        </nav>

        {/* Recent Notifications - Sidebar Panel */}
        <div className="px-4 pb-6">
          <div className="bg-white/10 rounded-xl p-4">
            <h3 className="text-sm mb-4 font-semibold">Recent Notifications</h3>
            <div className="space-y-3">
              {childData && (
                <>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-400 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-white/90 leading-tight">{childData.name} started their journey!</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-green-400 rounded-lg flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-white/90 leading-tight">Account successfully created</p>
                    </div>
                  </div>
                </>
              )}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-white/90 leading-tight">New missions available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-4 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Hamburger Menu for Mobile */}
            <button 
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu className="w-6 h-6 text-gray-600" />
            </button>
            <h1 className="text-xl lg:text-2xl text-gray-800 font-bold">Parent Dashboard</h1>
          </div>
          <div className="flex items-center gap-2 lg:gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Search className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">👤</span>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-600" />
              </button>

              {/* Dropdown Menu */}
              {showProfileMenu && (
                <>
                  <div 
                    className="fixed inset-0 z-10"
                    onClick={() => setShowProfileMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg overflow-hidden z-20 border border-gray-200">
                    {onSignOut && (
                      <button
                        onClick={() => {
                          setShowProfileMenu(false);
                          onSignOut();
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 transition-colors text-red-600"
                      >
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm">Sign Out</span>
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
            {/* Left Column - Performance & Notifications */}
            <div className="lg:col-span-2 space-y-4 lg:space-y-6">
              {/* Child Performance Summary Card */}
              {childData ? (
                <div className="bg-white rounded-2xl shadow-sm p-4 lg:p-6">
                  <div className="flex items-start gap-3 lg:gap-4 mb-4 lg:mb-6">
                    <div className="w-12 h-12 lg:w-16 lg:h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xl lg:text-2xl">
                        {childData.age <= 10 ? '👧' : '🧒'}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-lg lg:text-xl text-gray-800 mb-1 font-bold">{childData.name}'s Progress</h2>
                      <p className="text-xs lg:text-sm text-gray-500">Age: {childData.age}</p>
                    </div>
                  </div>

                  {/* Stat Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4">
                    {/* Level Card */}
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                          <LayoutDashboard className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-sm text-gray-600">Level</span>
                      </div>
                      <p className="text-2xl lg:text-3xl text-gray-800 font-bold">{childProgress.currentLevel}</p>
                    </div>

                    {/* Accuracy Card */}
                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border border-green-200">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-sm text-gray-600">Accuracy</span>
                      </div>
                      <p className="text-2xl lg:text-3xl text-gray-800 font-bold">{childProgress.accuracy}%</p>
                    </div>

                    {/* Total Score Card */}
                    <div className="bg-gradient-to-br from-orange-50 to-pink-100 rounded-xl p-4 border border-orange-200">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-pink-500 rounded-xl flex items-center justify-center">
                          <Award className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-sm text-gray-600">Total Score</span>
                      </div>
                      <p className="text-2xl lg:text-3xl text-gray-800 font-bold">{childProgress.totalScore}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
                  <p className="text-gray-500">Loading child information...</p>
                </div>
              )}

              {/* Recent Notifications Panel */}
              <div className="bg-white rounded-2xl shadow-sm p-4 lg:p-6">
                <h2 className="text-lg lg:text-xl text-gray-800 mb-4 font-bold">Recent Activity</h2>
                <div className="space-y-3 lg:space-y-4">
                  {childData && (
                    <div className="flex items-start gap-3 lg:gap-4 pb-3 lg:pb-4 border-b border-gray-100">
                      <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Award className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800 mb-1 text-sm lg:text-base">{childData.name} joined CyberQuest!</p>
                        <p className="text-gray-500 text-xs lg:text-sm">Ready to start learning</p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-start gap-3 lg:gap-4 pb-3 lg:pb-4 border-b border-gray-100">
                    <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-800 mb-1 text-sm lg:text-base">Account created successfully</p>
                      <p className="text-gray-500 text-xs lg:text-sm">Parent verification complete</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 lg:gap-4">
                    <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-5 h-5 text-pink-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-800 mb-1 text-sm lg:text-base">New missions available!</p>
                      <p className="text-gray-500 text-xs lg:text-sm">Password Castle awaits</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Child Info & Login Code */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm p-4 lg:p-6 lg:sticky lg:top-6 space-y-4 lg:space-y-6">
                <h2 className="text-lg lg:text-xl text-gray-800 font-bold">Child Account</h2>
                
                {childData ? (
                  <>
                    {/* Child Info */}
                    <div className="flex flex-col gap-3 p-4 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-lg">{childData.age <= 10 ? '👧' : '🧒'}</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-gray-800 text-base font-bold">{childData.name}</p>
                          <p className="text-sm text-gray-600">Age: {childData.age}</p>
                        </div>
                      </div>
                      
                      {/* Progress Bar */}
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs text-gray-500">Progress</span>
                          <span className="text-xs text-gray-700 font-semibold">{childProgress.completedLevels}/5 levels</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-green-400 to-blue-500 transition-all duration-500"
                            style={{ width: `${(childProgress.completedLevels / 5) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    {/* Login Code Section */}
                    <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-300 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Hash className="w-5 h-5 text-orange-600" />
                          <h3 className="text-sm font-bold text-gray-800">Login Code</h3>
                        </div>
                        <button
                          onClick={() => setShowLoginCode(!showLoginCode)}
                          className="p-1.5 hover:bg-orange-200/50 rounded-lg transition-colors"
                        >
                          <Eye className={`w-4 h-4 ${showLoginCode ? 'text-orange-600' : 'text-gray-400'}`} />
                        </button>
                      </div>
                      
                      <div className="bg-white/80 rounded-lg p-3 text-center">
                        {showLoginCode ? (
                          <p className="text-4xl font-bold text-gray-800 font-mono tracking-[0.3em]">
                            {childData.loginCode}
                          </p>
                        ) : (
                          <p className="text-4xl font-bold text-gray-400 font-mono tracking-[0.3em]">
                            ••
                          </p>
                        )}
                      </div>
                      
                      <p className="text-xs text-gray-600 mt-3 text-center">
                        Share this code with {childData.name} for login
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500 text-sm">Loading...</p>
                  </div>
                )}

                {/* Generate Report Button */}
                <button
                  onClick={() => {
                    setReportData(generateProgressReport());
                    setShowReportModal(true);
                  }}
                  className="w-full bg-gradient-to-r from-[#2d5a8a] to-[#1e3a5f] text-white py-3 lg:py-4 rounded-xl hover:shadow-lg transition-all text-sm lg:text-base font-semibold"
                >
                  Generate Progress Report
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Progress Report Modal */}
      {showReportModal && reportData && (
        <ProgressReportModal
          data={reportData}
          onClose={() => setShowReportModal(false)}
        />
      )}
    </div>
  );
}