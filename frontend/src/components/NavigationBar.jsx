import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  LayoutDashboard,
  Calendar,
  Heart,
  UtensilsCrossed,
  BookOpen,
  Search,
  BookMarked,
  FileText,
  List,
  Lightbulb,
  GraduationCap,
  CalendarCheck,
  Target,
  Book,
  User,
  Goal,
  Settings,
  Activity,
  TrendingUp,
  BarChart3,
  FileBarChart,
  PieChart,
  Info,
  HelpCircle,
  MessageCircle,
  Menu,
  X,
  ChevronDown
} from 'lucide-react';

const NavigationBar = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const location = useLocation();

  // Close menu when route changes
  useEffect(() => {
    setOpenMenu(null);
  }, [location.pathname]);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (openMenu && !event.target.closest('nav')) {
        setOpenMenu(null);
      }
    };

    if (openMenu) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [openMenu]);

  // Main 9 Pages
  const mainPages = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'About', path: '/about', icon: Info },
    { label: 'Food Database', path: '/sri-lankan-foods', icon: BookMarked },
    { label: 'Meal Plans', path: '/meal-plans', icon: CalendarCheck },
    { label: 'Daily Tracker', path: '/meal-log', icon: BookOpen },
    { label: 'Health Tips', path: '/nutrition-tips', icon: Lightbulb },
    { label: 'Profile', path: '/profile', icon: User },
    { label: 'Contact', path: '/contact', icon: MessageCircle }
  ];

  const menuItems = [
    {
      title: 'Main Pages',
      icon: Home,
      items: mainPages
    },
    {
      title: 'Home & Overview',
      icon: Home,
      items: [
        { label: 'Home', path: '/', icon: Home },
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { label: 'Daily Summary', path: '/daily-summary', icon: Calendar },
        { label: 'Health Insights', path: '/health-insights', icon: Heart }
      ]
    },
    {
      title: 'Meal & Nutrition Tracking',
      icon: UtensilsCrossed,
      items: [
        { label: 'Add Meal', path: '/add-meal', icon: UtensilsCrossed },
        { label: 'Meal Log', path: '/meal-log', icon: BookOpen },
        { label: 'Food Search', path: '/food-search', icon: Search },
        { label: 'Sri Lankan Foods Library', path: '/sri-lankan-foods', icon: BookMarked },
        { label: 'Nutrition Details', path: '/nutrition-details', icon: FileText },
        { label: 'My Meals', path: '/my-meals', icon: List }
      ]
    },
    {
      title: 'Guidance & Learning',
      icon: Lightbulb,
      items: [
        { label: 'Nutrition Tips', path: '/nutrition-tips', icon: Lightbulb },
        { label: 'Healthy Eating Guide', path: '/healthy-eating-guide', icon: GraduationCap },
        { label: 'Meal Plans', path: '/meal-plans', icon: CalendarCheck },
        { label: 'Diet Goals', path: '/diet-goals', icon: Target },
        { label: 'Learn About Local Foods', path: '/learn-local-foods', icon: Book }
      ]
    },
    {
      title: 'Personalization',
      icon: User,
      items: [
        { label: 'My Profile', path: '/profile', icon: User },
        { label: 'Health Goals', path: '/health-goals', icon: Goal },
        { label: 'Preferences', path: '/preferences', icon: Settings },
        { label: 'Activity Level', path: '/activity-level', icon: Activity }
      ]
    },
    {
      title: 'Progress & Analytics',
      icon: TrendingUp,
      items: [
        { label: 'Progress Tracker', path: '/progress-tracker', icon: TrendingUp },
        { label: 'Weekly Report', path: '/weekly-report', icon: BarChart3 },
        { label: 'Monthly Report', path: '/monthly-report', icon: FileBarChart },
        { label: 'Calories & Nutrients Overview', path: '/calories-nutrients', icon: PieChart }
      ]
    },
    {
      title: 'Support Pages',
      icon: HelpCircle,
      items: [
        { label: 'About the App', path: '/about', icon: Info },
        { label: 'Contact / Help', path: '/contact', icon: MessageCircle },
        { label: 'FAQ', path: '/faq', icon: HelpCircle },
        { label: 'Settings', path: '/settings', icon: Settings }
      ]
    }
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const toggleMenu = (menuTitle) => {
    setOpenMenu(openMenu === menuTitle ? null : menuTitle);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-slate-900/95 backdrop-blur-sm border-b border-emerald-500/20 shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-emerald-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm sm:text-base">N</span>
            </div>
            <span className="text-base sm:text-lg md:text-xl font-bold text-white">Nutrition Advisor</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {menuItems.map((menu) => {
              const MenuIcon = menu.icon;
              return (
                <div key={menu.title} className="relative group">
                  <button
                    onClick={() => toggleMenu(menu.title)}
                    className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                      openMenu === menu.title || menu.items.some(item => isActive(item.path))
                        ? 'text-emerald-400 bg-emerald-500/10'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <MenuIcon className="w-4 h-4" />
                    <span>{menu.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        openMenu === menu.title ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openMenu === menu.title && (
                    <div className="absolute top-full left-0 mt-1 w-72 bg-slate-800 rounded-lg shadow-xl border border-emerald-500/20 py-2 z-50">
                      {menu.items.map((item) => {
                        const ItemIcon = item.icon;
                        return (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setOpenMenu(null)}
                            className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                              isActive(item.path)
                                ? 'text-emerald-400 bg-emerald-500/10 border-l-2 border-emerald-500'
                                : 'text-slate-300 hover:text-white hover:bg-slate-700'
                            }`}
                          >
                            <ItemIcon className="w-4 h-4 flex-shrink-0" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpenMenu(openMenu === 'mobile' ? null : 'mobile')}
            className="lg:hidden text-white p-2 hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {openMenu === 'mobile' ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {openMenu === 'mobile' && (
          <div className="lg:hidden py-4 border-t border-emerald-500/20 max-h-[calc(100vh-4rem)] overflow-y-auto">
            {menuItems.map((menu) => {
              const MenuIcon = menu.icon;
              return (
                <div key={menu.title} className="mb-2">
                  <button
                    onClick={() => toggleMenu(`mobile-${menu.title}`)}
                    className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <MenuIcon className="w-4 h-4" />
                      <span>{menu.title}</span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        openMenu === `mobile-${menu.title}` ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openMenu === `mobile-${menu.title}` && (
                    <div className="mt-1 pl-4 space-y-1">
                      {menu.items.map((item) => {
                        const ItemIcon = item.icon;
                        return (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setOpenMenu(null)}
                            className={`flex items-center gap-3 px-4 py-2.5 text-sm rounded-lg transition-colors ${
                              isActive(item.path)
                                ? 'text-emerald-400 bg-emerald-500/10'
                                : 'text-slate-400 hover:text-white hover:bg-slate-800'
                            }`}
                          >
                            <ItemIcon className="w-4 h-4 flex-shrink-0" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavigationBar;

