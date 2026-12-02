import React, { useState, useEffect } from 'react';
import Header from './components/header/Header';
import Home from './pages/Home';
import RZG2LPlatform from './pages/products/RZG2LPlatform';
import RZG2LSMARCSoM from './pages/products/RZG2LSMARCSoM';
import RZG2NPlatform from './pages/products/RZG2NPlatform';
import RZG2NSBC from './pages/products/RZG2NSBC';
import RZV2LPlatform from './pages/products/RZV2LPlatform';
import RZV2LSBC from './pages/products/RZV2LSBC';
import RZV2HPlatform from './pages/products/RZV2HPlatform';
import RZV2HSBC from './pages/products/RZV2HSBC';
import RZV2HProduct from './pages/products/RZV2HProduct';
import SolutionDetail from './pages/solutions/SolutionDetail';
import VehicleMobilityPage from './pages/solutions/VehicleMobilityPage';
import VideoSurveillancePage from './pages/solutions/VideoSurveillancePage';
import IndustrialVisionPage from './pages/solutions/IndustrialVisionPage';
import DefenceVisionPage from './pages/solutions/DefenceVisionPage';
import AboutUsPage from './pages/AboutUsPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import Footer from './components/common/Footer';
import ThemeToggle from './components/common/ThemeToggle';

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window !== 'undefined') {
      const p = window.location.pathname.toLowerCase().replace(/\/+$/, '');
      if (p === '/products/rz-g2l/sbc' || p === '/products/rzg2l/sbc') {
        window.history.replaceState({}, '', '/products/rzg2l/complete-sbc/');
        return '/products/rzg2l/complete-sbc/';
      }
      if (p === '/products/rz-v2l/sbc' || p === '/products/rzv2l/sbc') {
        window.history.replaceState({}, '', '/products/rzv2l/complete-sbc/');
        return '/products/rzv2l/complete-sbc/';
      }
      if (p === '/products/rz-v2h/sbc' || p === '/products/rzv2h/sbc') {
        window.history.replaceState({}, '', '/products/rzv2h/complete-sbc/');
        return '/products/rzv2h/complete-sbc/';
      }
      return window.location.pathname;
    }
    return '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    const handleNavigate = (e) => {
      let targetPath = e.detail;
      if (targetPath) {
        const p = targetPath.split('#')[0].split('?')[0].toLowerCase().replace(/\/+$/, '');
        if (p === '/products/rz-g2l/sbc' || p === '/products/rzg2l/sbc') {
          targetPath = '/products/rzg2l/complete-sbc/';
        } else if (p === '/products/rz-v2l/sbc' || p === '/products/rzv2l/sbc') {
          targetPath = '/products/rzv2l/complete-sbc/';
        } else if (p === '/products/rz-v2h/sbc' || p === '/products/rzv2h/sbc') {
          targetPath = '/products/rzv2h/complete-sbc/';
        }
        window.history.pushState({}, '', targetPath);
        setCurrentPath(targetPath);
        if (!targetPath.includes('#')) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('aiegx-navigate', handleNavigate);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('aiegx-navigate', handleNavigate);
    };
  }, []);

  const cleanPath = currentPath.split('#')[0].split('?')[0].toLowerCase().replace(/\/+$/, '') || '/';
  const isRzg2lPlatformPage =
    cleanPath === '/products/rz-g2l' || cleanPath === '/products/rzg2l' || cleanPath === '/rz-g2l';
  const isRzg2lSmarcSomPage =
    cleanPath === '/products/rz-g2l/smarc-som' ||
    cleanPath === '/products/rzg2l-smarc-som' ||
    cleanPath === '/products/rz-g2l/som';
  const isRzg2lCarrierPage = cleanPath === '/products/rz-g2l/carrier-board';
  const isRzg2lSbcPage =
    cleanPath === '/products/rzg2l/complete-sbc' ||
    cleanPath === '/products/rz-g2l/complete-sbc' ||
    cleanPath === '/products/rz-g2l/sbc' ||
    cleanPath === '/products/rzg2l/sbc';
  const isRzg2nPlatformPage =
    cleanPath === '/products/rz-g2n' || cleanPath === '/products/rzg2n' || cleanPath === '/rz-g2n';
  const isRzg2nSbcPage =
    cleanPath === '/products/rz-g2n/sbc' ||
    cleanPath === '/products/rzg2n-sbc' ||
    cleanPath === '/products/rz-g2n/development-platform';
  const isRzv2lPlatformPage =
    cleanPath === '/products/rz-v2l' || cleanPath === '/products/rzv2l' || cleanPath === '/rz-v2l' || cleanPath === '/rzv2l';
  const isRzv2lSomPage =
    cleanPath === '/products/rzv2l/som' ||
    cleanPath === '/products/rz-v2l/som' ||
    cleanPath === '/products/rzv2l/smarc-som' ||
    cleanPath === '/products/rz-v2l/smarc-som';
  const isRzv2lSbcPage =
    cleanPath === '/products/rzv2l/complete-sbc' ||
    cleanPath === '/products/rz-v2l/complete-sbc' ||
    cleanPath === '/products/rz-v2l/sbc' ||
    cleanPath === '/products/rzv2l/sbc' ||
    cleanPath === '/products/rz-v2l/carrier-board' ||
    cleanPath === '/products/rzv2l/carrier-board';
  const isRzv2lDevKitPage =
    cleanPath === '/products/rzv2l/development-kit' ||
    cleanPath === '/products/rz-v2l/development-kit' ||
    cleanPath === '/products/rzv2l/dev-kit' ||
    cleanPath === '/products/rz-v2l/dev-kit';
  const isRzv2hPlatformPage =
    cleanPath === '/products/rz-v2h' || cleanPath === '/products/rzv2h' || cleanPath === '/rz-v2h' || cleanPath === '/rzv2h';
  const isRzv2hSbcPage =
    cleanPath === '/products/rzv2h/complete-sbc' ||
    cleanPath === '/products/rz-v2h/complete-sbc' ||
    cleanPath === '/products/rz-v2h/sbc' ||
    cleanPath === '/products/rzv2h/sbc';
  const isVehicleMobilityPage =
    cleanPath === '/vehicle-mobility' || cleanPath === '/solutions/vehicle-mobility';
  const isVideoSurveillancePage =
    cleanPath === '/solutions/video-surveillance' || cleanPath === '/video-surveillance';
  const isIndustrialVisionPage =
    cleanPath === '/solutions/industrial-machine-vision' ||
    cleanPath === '/solutions/industrial-vision' ||
    cleanPath === '/industrial-machine-vision';
  const isDefenceVisionPage =
    cleanPath === '/solutions/defence-advanced-vision' ||
    cleanPath === '/solutions/defence-advanced' ||
    cleanPath === '/defence-advanced-vision';
  const isAboutUsPage = cleanPath === '/about-us' || cleanPath === '/about';
  const isContactPage = cleanPath === '/contact-us' || cleanPath === '/contact';
  const isPrivacyPolicyPage = cleanPath === '/privacy-policy' || cleanPath === '/privacy';
  const isSolutionsPage = cleanPath.startsWith('/solutions');
  const solutionSlug = isSolutionsPage
    ? cleanPath.replace(/^\/solutions\/?/, '').split('/')[0]
    : '';

  const renderContent = () => {
    if (isPrivacyPolicyPage) return <PrivacyPolicyPage />;
    if (isContactPage) return <ContactPage />;
    if (isAboutUsPage) return <AboutUsPage />;
    if (isVehicleMobilityPage) return <VehicleMobilityPage />;
    if (isVideoSurveillancePage) return <VideoSurveillancePage />;
    if (isIndustrialVisionPage) return <IndustrialVisionPage />;
    if (isDefenceVisionPage) return <DefenceVisionPage />;
    if (cleanPath === '/solutions') return <VehicleMobilityPage />;
    if (isSolutionsPage) return <SolutionDetail slug={solutionSlug} />;
    if (isRzg2lPlatformPage) return <RZG2LPlatform />;
    if (isRzg2lSmarcSomPage) return <RZG2LSMARCSoM productSlug="smarc-som" />;
    if (isRzg2lCarrierPage) return <RZG2LSMARCSoM productSlug="carrier-board" />;
    if (isRzg2lSbcPage) return <RZG2LSMARCSoM productSlug="sbc" />;
    if (isRzg2nPlatformPage) return <RZG2NPlatform />;
    if (isRzg2nSbcPage) return <RZG2NSBC />;
    if (isRzv2lPlatformPage) return <RZV2LPlatform />;
    if (isRzv2lSomPage) return <RZV2LSBC productSlug="som" />;
    if (isRzv2lSbcPage) return <RZV2LSBC productSlug="sbc" />;
    if (isRzv2lDevKitPage) return <RZV2LSBC productSlug="dev-kit" />;
    if (isRzv2hPlatformPage) return <RZV2HPlatform />;
    if (isRzv2hSbcPage) return <RZV2HSBC />;
    if (cleanPath === '/') return <Home />;
    return <NotFoundPage />;
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip min-w-0 bg-[#F4F8FD] dark:bg-[#0D1733] text-[#0F172A] dark:text-[#F8FAFC] flex flex-col justify-between transition-colors duration-300">
      <Header />
      <main className="flex-1 w-full max-w-full overflow-x-clip min-w-0">
        {renderContent()}
      </main>
      <Footer />
      <ThemeToggle />
    </div>
  );
}

function NotFoundPage() {
  return (
    <section className="min-h-[60vh] flex items-center py-16 sm:py-20 bg-[var(--page-bg)] text-[var(--text-primary)]">
      <div className="section-container w-full text-center">
        <p className="text-sm font-mono font-bold tracking-[0.2em] text-[#089EC2] dark:text-[#2DD4F0]">
          404
        </p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
          The page you are looking for does not exist or is no longer available.
        </p>
        <a
          href="/"
          className="mt-7 inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#089EC2] to-[#1672E8] hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#089EC2] dark:focus-visible:ring-[#2DD4F0]"
        >
          Return to Home
        </a>
      </div>
    </section>
  );
}
