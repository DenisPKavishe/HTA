import React from 'react';

import Footer from '../Landing Page/Footer/Footer';
import FloatingButtons from '../Landing Page/FloatingButtons/FloatingButton';
import NotFoundHero from './NotFoundHero/Hero';

export default function NotFoundPage() {
  return (
    <>
        <div className="flex justify-center align center">
            <NotFoundHero />
        </div>
        <FloatingButtons />
      <Footer />
    </>
  );
}