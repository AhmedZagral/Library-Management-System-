import { Link, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { BookOpen, Home, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { LanguageSwitcher } from './LanguageSwitcher';

export const Layout = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white border-b border-border sticky top-0 z-50 shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity min-w-0">
              <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 text-primary flex-shrink-0" />
              <div className="min-w-0">
                <h1 className="text-sm sm:text-xl font-bold text-foreground truncate">
                  {t('nav.title')}
                </h1>
                <p className="text-xs text-muted-foreground hidden sm:block truncate">
                  {t('nav.subtitle')}
                </p>
              </div>
            </Link>

            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <Link to="/" className="hidden sm:block">
                <Button variant="outline" className="gap-2">
                  <Home className="w-4 h-4" />
                  <span className="hidden md:inline">{t('nav.dashboard')}</span>
                </Button>
              </Link>
              
              <Link to="/add-book" className="hidden sm:block">
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  <span className="hidden md:inline">{t('nav.addBook')}</span>
                </Button>
              </Link>

              {/* Mobile-only nav buttons */}
              <Link to="/" className="sm:hidden">
                <Button variant="outline" size="icon">
                  <Home className="w-4 h-4" />
                </Button>
              </Link>
              
              <Link to="/add-book" className="sm:hidden">
                <Button size="icon">
                  <Plus className="w-4 h-4" />
                </Button>
              </Link>

              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Page Content */}
      <main>
        <Outlet />
      </main>
    </div>
  );
};
