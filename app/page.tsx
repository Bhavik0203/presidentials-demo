"use client";

import { useEffect } from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import Overview from "./components/Overview";
import Highlights from "./components/Highlights";
// import MasterPlan from "./components/MasterPlan";
import Aminities from "./components/Aminities";
import Gallery from "./components/Gallery";
import Location from "./components/Location";
import Infrastructure from "./components/Infrastructure";
// import InfiniteAccess from "./components/InfiniteAccess";
import Contactus from "./components/Contactus";
import Footer from "./components/Footer";
import LeadPopup from "./components/LeadPopup";
// import Investment from "./components/Investment";
import Pricing from "./components/Pricing";
import WhatsAppPopup from "./components/WhatsAppPopup";
import CallNowButton from "./components/CallNowButton";
import StickyButton from "./components/StickyButton";
import ScrollToTop from "./components/ScrollToTop";
import Partners from "./components/partners";
import Testimonials from "./components/testimonials";
// import Configuration from "./components/Configuration";

export default function Page() {
  // Force scroll to top immediately when component renders
  if (typeof window !== 'undefined') {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }

  useEffect(() => {
    // Multiple approaches to ensure page starts at top
    const scrollToTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    
    // Disable scroll restoration
    window.history.scrollRestoration = 'manual';
    
    // Immediate scroll
    scrollToTop();
    
    // Also scroll after delays to ensure it overrides browser behavior
    setTimeout(scrollToTop, 0);
    setTimeout(scrollToTop, 100);
    setTimeout(scrollToTop, 500);
    
    // Handle page visibility changes
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        scrollToTop();
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <div className="relative min-h-screen">
      <Header />
      <Home />
      <Overview />
      <Testimonials />
      <Highlights />
      <Aminities />
      <Location />
      <Infrastructure />
      <Pricing />
      {/* <Investment /> */}
      {/* <MasterPlan />
      <Configuration /> */}
      {/* <InfiniteAccess /> */}
      <Gallery />
      <Contactus />
      <Partners/>
      <Footer />
      <LeadPopup />
      <WhatsAppPopup />
      <CallNowButton />
      <StickyButton />
      <ScrollToTop />
    </div>
  );
}
