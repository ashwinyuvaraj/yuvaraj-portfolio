import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';
import PageTransition from './PageTransition';
import ScrollToTop from '../ui/ScrollToTop';
import Footer from './Footer';
import ChatWidget from '../../chatbot/ChatWidget';
export default function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen">
      <Sidebar />
      <MobileNav />
      <main className="lg:pl-64 pt-16 lg:pt-0 min-h-screen flex flex-col">
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <PageTransition key={location.pathname}>
              <Outlet />
            </PageTransition>
          </AnimatePresence>
        </div>
        <Footer />
      </main>
      <ScrollToTop />
      <ChatWidget />
    </div>
  );
}
