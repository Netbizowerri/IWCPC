import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { FloatingUtilities } from './components/FloatingUtilities';
import { MobileBottomDock } from './components/MobileBottomDock';
import { ScrollToTop } from './components/ScrollToTop';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { AboutPage } from './pages/AboutPage';
import { AccountPage } from './pages/AccountPage';
import { ApplyPage } from './pages/ApplyPage';
import { ContactPage } from './pages/ContactPage';
import { DepartmentDetailPage } from './pages/DepartmentDetailPage';
import { DepartmentsPage } from './pages/DepartmentsPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';

function NotFoundPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-24 text-center lg:px-8">
      <div className="glass-panel rounded-3xl p-10">
        <p className="font-display text-xs font-bold tracking-[0.14em] text-[#EC6A1E]">
          404
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0065A8]">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-[#42546A]">
          The page you requested could not be located. Return home or browse all
          IWCPC departments.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="tactile rounded-lg bg-[#EC6A1E] px-6 py-3 text-sm font-bold text-white hover:bg-[#D45912]"
          >
            Return Home
          </Link>
          <Link
            to="/departments"
            className="tactile rounded-lg bg-[#0065A8] px-6 py-3 text-sm font-bold text-white hover:bg-[#004E85]"
          >
            All Departments
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="iwcpc-ambient-bg flex min-h-screen flex-col text-[#14263C]">
        <SiteHeader />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/departments" element={<DepartmentsPage />} />
            <Route path="/departments/:slug" element={<DepartmentDetailPage />} />
            <Route path="/apply" element={<ApplyPage />} />
            <Route path="/apply/:slug" element={<ApplyPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/privacy-policy" element={<LegalPage variant="privacy" />} />
            <Route path="/terms" element={<LegalPage variant="terms" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
        <SiteFooter />
        <MobileBottomDock />
        <FloatingUtilities />
      </div>
    </BrowserRouter>
  );
}
