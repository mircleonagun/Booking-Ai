import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { ServicesPage } from './components/ServicesPage';
import { PortfolioPage } from './components/PortfolioPage';
import { PricingPage } from './components/PricingPage';
import { ContactPage } from './components/ContactPage';
import { RegistrationForm } from './components/RegistrationForm';


interface RegistrationData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  industry: string;
  website: string;
  projectType: string;
  budget: string;
  timeline: string;
  projectDescription: string;
  howDidYouHear: string;
  specificInterests: string[];
  preferredContact: string;
  agreedToTerms: boolean;
  agreedToMarketing: boolean;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isRegistered, setIsRegistered] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [userRegistration, setUserRegistration] = useState<RegistrationData | null>(null);
  const [hasSkippedRegistration, setHasSkippedRegistration] = useState(false);

  // Check if user is already registered or has skipped registration
  useEffect(() => {
    const checkRegistrationStatus = () => {
      const registrationData = localStorage.getItem('movingPicturesRegistration');
      const skippedRegistration = localStorage.getItem('movingPicturesSkippedRegistration');
      
      if (registrationData) {
        try {
          const parsedData = JSON.parse(registrationData);
          setUserRegistration(parsedData);
          setIsRegistered(true);
        } catch (error) {
          console.error('Error parsing registration data:', error);
          // Clear invalid data
          localStorage.removeItem('movingPicturesRegistration');
        }
      } else if (skippedRegistration) {
        setHasSkippedRegistration(true);
      }
      setIsLoading(false);
    };

    checkRegistrationStatus();
  }, []);

  // Handle registration completion
  const handleRegistrationComplete = (registrationData: RegistrationData) => {
    setUserRegistration(registrationData);
    setIsRegistered(true);
    // Clear skip flag if user decides to register later
    localStorage.removeItem('movingPicturesSkippedRegistration');
  };

  // Handle skipping registration
  const handleSkipRegistration = () => {
    localStorage.setItem('movingPicturesSkippedRegistration', 'true');
    setHasSkippedRegistration(true);
  };

  // Google Analytics & Meta Pixel tracking setup
  useEffect(() => {
    // Initialize tracking for both registered and guest users
    if (!isRegistered && !hasSkippedRegistration) return;

    // Google Analytics 4 - Replace 'GA_MEASUREMENT_ID' with your actual GA4 measurement ID
    const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX'; // TODO: Replace with actual GA4 ID
    
    // Meta Pixel (Facebook Pixel) - Replace 'PIXEL_ID' with your actual pixel ID
    const PIXEL_ID = 'XXXXXXXXXXXXXXXXX'; // TODO: Replace with actual Meta Pixel ID
    
    // Only initialize tracking if valid IDs are provided (not placeholder values)
    const isValidGAId = GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== 'G-XXXXXXXXXX' && GA_MEASUREMENT_ID.startsWith('G-');
    const isValidPixelId = PIXEL_ID && PIXEL_ID !== 'XXXXXXXXXXXXXXXXX' && /^\d+$/.test(PIXEL_ID);

    // Development info for tracking setup
    if (!isValidGAId && !isValidPixelId) {
      console.info('🔧 Analytics Setup: Replace placeholder tracking IDs in App.tsx with real Google Analytics and Meta Pixel IDs to enable tracking.');
    } else if (!isValidGAId) {
      console.info('🔧 Analytics Setup: Replace GA_MEASUREMENT_ID placeholder with real Google Analytics ID to enable GA tracking.');
    } else if (!isValidPixelId) {
      console.info('🔧 Analytics Setup: Replace PIXEL_ID placeholder with real Meta Pixel ID to enable Facebook tracking.');
    }

    // Initialize Google Analytics only if valid ID is provided
    if (isValidGAId) {
      // Load Google Analytics
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
      document.head.appendChild(script);

      // Initialize Google Analytics
      window.dataLayer = window.dataLayer || [];
      function gtag(...args: any[]) {
        window.dataLayer.push(arguments);
      }
      gtag('js', new Date());
      gtag('config', GA_MEASUREMENT_ID, {
        page_title: document.title,
        page_location: window.location.href,
        user_id: userRegistration?.email || (hasSkippedRegistration ? 'guest_user' : undefined), // Track registered user or guest
        custom_parameter_1: isRegistered ? 'registered' : 'guest', // Track user type
      });

      // Store gtag function globally
      window.gtag = gtag;
    }

    // Initialize Meta Pixel only if valid ID is provided
    if (isValidPixelId) {
      // Load Meta Pixel
      !(function(f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
        if (f.fbq) return;
        n = f.fbq = function() {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = '2.0';
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      
      window.fbq('init', PIXEL_ID);
      window.fbq('track', 'PageView');
    }

    // Track page changes for SPA (only if tracking is initialized)
    const handlePageChange = () => {
      // Google Analytics page view
      if (isValidGAId && window.gtag) {
        window.gtag('config', GA_MEASUREMENT_ID, {
          page_title: document.title,
          page_location: window.location.href,
        });
      }
      
      // Meta Pixel page view
      if (isValidPixelId && window.fbq) {
        window.fbq('track', 'PageView');
      }
    };

    // Set up page change tracking
    window.addEventListener('popstate', handlePageChange);

    return () => {
      window.removeEventListener('popstate', handlePageChange);
    };
  }, [isRegistered, hasSkippedRegistration, userRegistration]);

  // Track page changes within the SPA
  useEffect(() => {
    // Track for both registered and guest users
    if (!isRegistered && !hasSkippedRegistration) return;

    // Update document title based on current page
    const pageTitles = {
      home: 'Moving Pictures - Expand Your Story | Professional Creative Services',
      services: 'Our Services - Moving Pictures | Character Design, Audiobooks & More',
      portfolio: 'Portfolio - Moving Pictures | Examples of Our Creative Work',
      pricing: 'Pricing - Moving Pictures | Transparent Pricing for Creative Services',
      contact: 'Contact Us - Moving Pictures | Start Your Creative Project Today'
    };

    document.title = pageTitles[currentPage as keyof typeof pageTitles] || pageTitles.home;

    // Track page view in Google Analytics (only if initialized)
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('config', 'G-XXXXXXXXXX', {
        page_title: document.title,
        page_location: window.location.origin + '/' + currentPage,
      });
    }

    // Track page view in Meta Pixel (only if initialized)
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'PageView');
    }
  }, [currentPage, isRegistered, hasSkippedRegistration]);

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading Moving Pictures...</p>
        </div>
      </div>
    );
  }

  // Show registration form if user is not registered and hasn't skipped
  if (!isRegistered && !hasSkippedRegistration) {
    return (
      <RegistrationForm 
        onRegistrationComplete={handleRegistrationComplete}
        onSkipRegistration={handleSkipRegistration}
      />
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onPageChange={setCurrentPage} />;
      case 'services':
        return <ServicesPage onPageChange={setCurrentPage} />;
      case 'portfolio':
        return <PortfolioPage onPageChange={setCurrentPage} />;
      case 'pricing':
        return <PricingPage onPageChange={setCurrentPage} />;
      case 'contact':
        return <ContactPage onPageChange={setCurrentPage} />;
      default:
        return <HomePage onPageChange={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation 
        currentPage={currentPage} 
        onPageChange={setCurrentPage}
        userRegistration={userRegistration}
      />
      {renderPage()}
    </div>
  );
}