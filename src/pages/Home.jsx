import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import business from '../data/business.json';
import HeroSection from '../components/home/HeroSection';
import FoodDiscovery from '../components/home/FoodDiscovery';
import VillageFavourites from '../components/home/VillageFavourites';
import OurVillage from '../components/home/OurVillage';
import SeasonalOffers from '../components/home/SeasonalOffers';
import Celebrations from '../components/home/Celebrations';
import GallerySection from '../components/home/GallerySection';
import LocationContact from '../components/home/LocationContact';
import MobileHeritageHome from '../components/home/MobileHeritageHome';
import StructuredData from '../components/shared/StructuredData';

gsap.registerPlugin(ScrollTrigger);

/**
 * Homepage combining all core customer-journey sections in natural sequence.
 * Motion uses GSAP selectively and respects prefers-reduced-motion.
 */
export default function Home() {
  const pageRef = useRef(null);

  useEffect(() => {
    document.title = business.seo.homeTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', business.seo.homeDescription);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !pageRef.current) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Subtle, immediate hero entrance (never hides content if JS is slow/disabled)
        gsap.from('[data-hero-animate] > *', {
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        // Gentle section reveals on scroll
        gsap.utils.toArray('[data-reveal]').forEach((section) => {
          gsap.from(section, {
            y: 22,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          });
        });
      }, pageRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={pageRef}>
      <StructuredData />
      <div className="mobile-only">
        <MobileHeritageHome />
      </div>
      <div className="desktop-only">
        <HeroSection />
        <FoodDiscovery />
        <VillageFavourites />
        <OurVillage />
        <SeasonalOffers />
        <Celebrations />
        <GallerySection />
        <LocationContact />
      </div>
    </div>
  );
}
