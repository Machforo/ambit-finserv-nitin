import React from 'react';
import Footer from '../../../components/Footer';
import Navbar from '../../../components/header/Navbar';
import Journey from '../../../components/journey';
import HeroSection from '@/src/components/heroSection';
import { images } from '@/src/assets/images';

export default function Home() {
  return (
    <>
      <HeroSection
        sliderImages={[
          images.journeyBanner,
          images.loanBanner1,
          images.loanBanner2,
        ]}
      />
      <Journey />
    </>
  );
}
