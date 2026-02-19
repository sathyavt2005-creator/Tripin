
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'destinations', label: 'Destinations', icon: '🌎' },
    { id: 'hotels', label: 'Hotels', icon: '🏨' },
    { id: 'restaurants', label: 'Restaurants', icon: '🍽️' },
    { id: 'planner', label: 'Planner', icon: '🧳' },
    { id: 'support', label: 'Support', icon: '📞' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => setActiveTab('home')}
          >
            <div className="bg-red-600 p-1.5 rounded-lg">
              <span className="text-white font-bold text-xl">T</span>
            </div>
            <h1 className="text-2xl font-black tracking-tighter text-blue-900">TRIP-IN</h1>
          </div>

          <nav className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`text-sm font-medium transition-colors hover:text-red-600 ${
                  activeTab === item.id ? 'text-red-600 border-b-2 border-red-600' : 'text-slate-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button className="md:hidden p-2 text-slate-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-blue-900 text-white pt-12 pb-8 mt-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <h2 className="text-xl font-bold">TRIP-IN</h2>
              <p className="text-blue-100 text-sm">
                The world's most trusted travel guide. Real reviews, real travelers, real experiences.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Explore</h3>
              <ul className="space-y-2 text-sm text-blue-100">
                <li className="hover:text-white cursor-pointer" onClick={() => setActiveTab('destinations')}>Write a Review</li>
                <li className="hover:text-white cursor-pointer" onClick={() => setActiveTab('planner')}>Travel Guides</li>
                <li className="hover:text-white cursor-pointer" onClick={() => setActiveTab('hotels')}>Best of the Best</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-blue-100">
                <li className="hover:text-white cursor-pointer" onClick={() => setActiveTab('support')}>Help Center</li>
                <li className="hover:text-white cursor-pointer">Privacy Policy</li>
                <li className="hover:text-white cursor-pointer">Terms of Use</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Newsletter</h3>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-blue-800 border-none rounded-l-lg px-4 py-2 text-sm focus:ring-2 focus:ring-red-500 w-full"
                />
                <button className="bg-red-600 px-4 py-2 rounded-r-lg text-sm font-bold hover:bg-red-700 transition">Go</button>
              </div>
            </div>
          </div>
          <div className="border-t border-blue-800 pt-8 text-center text-xs text-blue-200">
            © {new Date().getFullYear()} TRIP-IN Inc. All rights reserved.
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-3 shadow-lg z-50">
          {navItems.slice(0, 5).map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="flex flex-col items-center space-y-1"
            >
              <span className="text-lg">{item.icon}</span>
              <span className={`text-[10px] uppercase font-bold ${activeTab === item.id ? 'text-red-600' : 'text-slate-500'}`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
};

export default Layout;
