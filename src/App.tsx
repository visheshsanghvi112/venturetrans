import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './site/Home';
import AboutUs from './site/AboutUs';
import Blog from './site/Blog';
import ContactUs from './site/ContactUs';
import Team from './site/Team';
import WhatWeDo from './site/WhatWeDo';
import SolutionPage from './site/SolutionPage';
import Technology from './site/Technology';
import Ecosystem from './site/Ecosystem';
import StaffAugmentation from './site/StaffAugmentation';
import NotFound from './site/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/what-we-do" element={<WhatWeDo />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/our-team" element={<Team />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact-us" element={<ContactUs />} />

          <Route path="/about-us/what-we-do" element={<Navigate to="/what-we-do" replace />} />
          <Route path="/about-us/team" element={<Navigate to="/our-team" replace />} />

          <Route path="/solutions/technology" element={<Technology />} />
          <Route path="/solutions/ecosystem" element={<Ecosystem />} />
          <Route path="/solutions/staff-augmentation" element={<StaffAugmentation />} />
          <Route path="/solutions/merger-acquisitions-buyer" element={<SolutionPage />} />
          <Route path="/solutions/merger-acquisitions-seller" element={<SolutionPage />} />
          <Route path="/solutions/growth-advisory" element={<SolutionPage />} />
          <Route path="/solutions/gcc-setup" element={<SolutionPage />} />
          <Route path="/solutions/fundraising-ipo" element={<SolutionPage />} />
          <Route path="/solutions/:slug" element={<SolutionPage />} />
          <Route path="/what-we-do/:slug" element={<SolutionPage />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

