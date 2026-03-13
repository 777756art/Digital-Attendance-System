import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Pill, Home, Pill as MedicineIcon, User, MessageCircle, LogOut, Menu, X } from 'lucide-react';

interface NavigationProps {
  onLogout: () => void;
}

export function Navigation({ onLogout }: NavigationProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const navigationItems = [
    { path: '/home', label: 'Home', icon: Home },
    { path: '/medication', label: 'Medication', icon: MedicineIcon },
    { path: '/profile', label: 'Profile', icon: User },
    { path: '/chatbot', label: 'Chatbot', icon: MessageCircle },
  ];

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-40 hidden md:block">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/home')}>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600">
                <Pill className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Med AI Assistant</span>
            </div>

            {/* Navigation Links */}
            <div className="flex items-center gap-8">
              {navigationItems.map(({ path, label, icon: Icon }) => (
                <button
                  key={path}
                  onClick={() => navigate(path)}
                  className={`flex items-center gap-2 font-semibold transition ${
                    isActive(path)
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-blue-600'
                  }`}
                >
                  <Icon size={20} />
                  {label}
                </button>
              ))}

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
              >
                <LogOut size={20} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-40 md:hidden">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600">
              <Pill className="h-6 w-6 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-900">Med AI</span>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="border-t bg-white absolute top-full left-0 right-0 flex flex-col py-4">
            {navigationItems.map(({ path, label, icon: Icon }) => (
              <button
                key={path}
                onClick={() => {
                  navigate(path);
                  setIsOpen(false);
                }}
                className={`flex items-center gap-3 px-4 py-3 font-semibold transition ${
                  isActive(path)
                    ? 'text-blue-600 bg-blue-50 border-l-4 border-blue-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon size={20} />
                {label}
              </button>
            ))}

            <button
              onClick={() => {
                handleLogout();
                setIsOpen(false);
              }}
              className="flex items-center gap-3 px-4 py-3 bg-red-600 text-white font-semibold hover:bg-red-700 transition m-4 rounded-lg"
            >
              <LogOut size={20} />
              Logout
            </button>
          </div>
        )}
      </nav>

      {/* Spacer for mobile */}
      <div className="h-16 md:hidden"></div>
    </>
  );
}
