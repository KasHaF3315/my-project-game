import { LayoutDashboard, Users, Baby, Target, FileText, Settings, Search, Menu, X, LogOut, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface AdminDashboardProps {
  onNavigateToChild?: () => void;
  onNavigateToParent?: () => void;
  onSignOut?: () => void;
}

export function AdminDashboard({ onNavigateToChild, onNavigateToParent, onSignOut }: AdminDashboardProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'overview' | 'users' | 'children'>('overview');
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Mock data for users (parents)
  const users = [
    { id: 1, name: 'Mia Carlson', email: 'mia@example.com', activity: 'Joined 3 days ago', children: ['Alex', 'Sophie'] },
    { id: 2, name: 'John Smith', email: 'john@example.com', activity: 'Joined 6 days ago', children: ['Tommy'] },
    { id: 3, name: 'Emma Johnson', email: 'emma@example.com', activity: 'Joined 6 days ago', children: ['Lily', 'Max'] },
  ];

  // Mock data for children
  const children = [
    { id: 1, name: 'Alex', age: 8, parent: 'Mia Carlson', level: 3, progress: 75 },
    { id: 2, name: 'Sophie', age: 10, parent: 'Mia Carlson', level: 5, progress: 60 },
    { id: 3, name: 'Tommy', age: 7, parent: 'John Smith', level: 2, progress: 40 },
    { id: 4, name: 'Lily', age: 9, parent: 'Emma Johnson', level: 4, progress: 85 },
    { id: 5, name: 'Max', age: 6, parent: 'Emma Johnson', level: 1, progress: 20 },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-[#4169e1] rounded-lg flex items-center justify-center">
          <LayoutDashboard className="w-6 h-6 text-white" />
        </div>
        <span className="text-lg text-gray-800">CyberQuest Admin</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4">
        <button
          onClick={() => setActiveSection('overview')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
            activeSection === 'overview'
              ? 'bg-blue-50 text-[#4169e1]'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>Overview</span>
        </button>
        <button
          onClick={() => setActiveSection('users')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
            activeSection === 'users'
              ? 'bg-blue-50 text-[#4169e1]'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <Users className="w-5 h-5" />
          <span>Users</span>
        </button>
        <button
          onClick={() => setActiveSection('children')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
            activeSection === 'children'
              ? 'bg-blue-50 text-[#4169e1]'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <Baby className="w-5 h-5" />
          <span>Children</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 text-gray-700 hover:bg-gray-100 transition-colors">
          <Target className="w-5 h-5" />
          <span>Missions</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 text-gray-700 hover:bg-gray-100 transition-colors">
          <FileText className="w-5 h-5" />
          <span>Reports</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 text-gray-700 hover:bg-gray-100 transition-colors">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
      </nav>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 lg:transform-none ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Close button for mobile */}
        <button
          onClick={() => setIsSidebarOpen(false)}
          className="absolute top-4 right-4 lg:hidden p-2 rounded-lg hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>

        <SidebarContent />
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 p-4 lg:px-8 lg:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
              >
                <Menu className="w-6 h-6" />
              </button>
              <h1 className="text-2xl lg:text-3xl text-gray-800">
                {activeSection === 'overview' && 'Overview'}
                {activeSection === 'users' && 'Users'}
                {activeSection === 'children' && 'Children'}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 rounded-lg hover:bg-gray-100">
                <Search className="w-5 h-5 text-gray-600" />
              </button>
              <div className="relative">
                <div
                  className="w-10 h-10 bg-[#4169e1] rounded-full flex items-center justify-center"
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                >
                  <span className="text-white text-sm">AD</span>
                </div>
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                    <button
                      className="block w-full px-4 py-2 text-gray-800 hover:bg-gray-100"
                      onClick={onSignOut}
                    >
                      <LogOut className="w-5 h-5 mr-2 inline-block" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {/* Overview Section */}
            {activeSection === 'overview' && (
              <>
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-8">
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Users className="w-6 h-6 text-[#4169e1]" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total Parents</p>
                        <p className="text-2xl text-gray-800">1,245</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Baby className="w-6 h-6 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total Children</p>
                        <p className="text-2xl text-gray-800">2,980</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <Target className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Active Missions Today</p>
                        <p className="text-2xl text-gray-800">32</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Access */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
                  <h2 className="text-xl text-gray-800 mb-4">Quick Access</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={onNavigateToParent}
                      className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <Users className="w-5 h-5 text-[#4169e1]" />
                      <span className="text-gray-800">View Parent Dashboard</span>
                    </button>
                    <button
                      onClick={onNavigateToChild}
                      className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
                    >
                      <Baby className="w-5 h-5 text-purple-600" />
                      <span className="text-gray-800">View Child Dashboard</span>
                    </button>
                  </div>
                </div>

                {/* Recent Users */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <h2 className="text-xl text-gray-800 mb-4">Recent Users</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 text-sm text-gray-600">Name</th>
                          <th className="text-left py-3 px-4 text-sm text-gray-600">Email</th>
                          <th className="text-left py-3 px-4 text-sm text-gray-600">Recent Activity</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.slice(0, 3).map((user) => (
                          <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-3 px-4 text-gray-800">{user.name}</td>
                            <td className="py-3 px-4 text-gray-600">{user.email}</td>
                            <td className="py-3 px-4 text-gray-600">{user.activity}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}

            {/* Users Section */}
            {activeSection === 'users' && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl text-gray-800">All Parents</h2>
                  <button
                    onClick={onNavigateToParent}
                    className="text-sm text-[#4169e1] hover:underline"
                  >
                    View Parent Dashboard →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Name</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Email</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Children</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Recent Activity</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 text-gray-800">{user.name}</td>
                          <td className="py-3 px-4 text-gray-600">{user.email}</td>
                          <td className="py-3 px-4 text-gray-600">{user.children.join(', ')}</td>
                          <td className="py-3 px-4 text-gray-600">{user.activity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Children Section */}
            {activeSection === 'children' && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl text-gray-800">All Children</h2>
                  <button
                    onClick={onNavigateToChild}
                    className="text-sm text-[#4169e1] hover:underline"
                  >
                    View Child Dashboard →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Name</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Age</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Parent</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Level</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Progress</th>
                      </tr>
                    </thead>
                    <tbody>
                      {children.map((child) => (
                        <tr key={child.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 text-gray-800">{child.name}</td>
                          <td className="py-3 px-4 text-gray-600">{child.age}</td>
                          <td className="py-3 px-4 text-gray-600">{child.parent}</td>
                          <td className="py-3 px-4 text-gray-600">Level {child.level}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden max-w-[100px]">
                                <div
                                  className="h-full bg-[#4169e1] rounded-full"
                                  style={{ width: `${child.progress}%` }}
                                ></div>
                              </div>
                              <span className="text-sm text-gray-600">{child.progress}%</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}