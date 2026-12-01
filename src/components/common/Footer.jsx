import React from 'react';
import Logo from './Logo';
import { navigateTo } from '../../utils/navigation';


export default function Footer() {
  return (
    <footer className="bg-[#EDF2F7] dark:bg-[#0D1733] text-[#14213D] dark:text-[#F8FAFC] pt-16 pb-12 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid: Branding & Multi-column links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#DBE4F0] dark:border-[#24355A]">
          
          {/* Brand Info (5 cols on lg) */}
          <div className="lg:col-span-5 flex flex-col">
            <Logo 
              className="mb-4" 
              imgClassName="w-10 h-10 sm:w-11 sm:h-11" 
              tagline="EMBEDDED HARDWARE & INTEGRATED SOLUTIONS"
              taglineClassName="text-[8px] min-[380px]:text-[9px] sm:text-[10px] md:text-[11px] lg:text-xs font-mono font-extrabold tracking-tight sm:tracking-normal leading-tight mt-0.5 select-none whitespace-nowrap uppercase text-[#40536D] dark:text-[#AAB6D0]"
            />

            <p className="text-sm text-[#52627C] dark:text-[#AAB6D0] leading-relaxed max-w-sm mb-6">
              AIEGX designs and develops embedded hardware products and integrated solutions for transportation, surveillance, industrial automation, and defence applications.
            </p>
          </div>

          {/* Links Column 1: Hardware Products (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#089EC2] dark:text-[#2DD4F0] font-bold">
              HARDWARE PRODUCTS
            </h4>
            <ul className="space-y-2 text-xs text-[#52627C] dark:text-[#AAB6D0]">
              <li><a href="/products/rz-g2l" onClick={(e) => navigateTo('/products/rz-g2l', e)} className="hover:text-[#089EC2] dark:hover:text-[#2DD4F0] transition-colors">RZ/G2L-Based Platforms</a></li>
              <li><a href="/products/rz-g2n/sbc" onClick={(e) => navigateTo('/products/rz-g2n/sbc', e)} className="hover:text-[#089EC2] dark:hover:text-[#2DD4F0] transition-colors">RZ/G2N SBC</a></li>
              <li><a href="/products/rz-v2l" onClick={(e) => navigateTo('/products/rz-v2l', e)} className="hover:text-[#089EC2] dark:hover:text-[#2DD4F0] transition-colors">RZ/V2L-Based Platforms</a></li>
              <li><a href="/products/rz-v2h/sbc" onClick={(e) => navigateTo('/products/rz-v2h/sbc', e)} className="hover:text-[#089EC2] dark:hover:text-[#2DD4F0] transition-colors">RZ/V2H SBC</a></li>
            </ul>
          </div>

          {/* Links Column 2: Integrated Solutions (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#089EC2] dark:text-[#2DD4F0] font-bold">
              INTEGRATED SOLUTIONS
            </h4>
            <ul className="space-y-2 text-xs text-[#52627C] dark:text-[#AAB6D0]">
              <li><a href="/solutions/vehicle-mobility" onClick={(e) => navigateTo('/solutions/vehicle-mobility', e)} className="hover:text-[#089EC2] dark:hover:text-[#2DD4F0] transition-colors">Vehicle & Mobility Solutions</a></li>
              <li><a href="/solutions/video-surveillance" onClick={(e) => navigateTo('/solutions/video-surveillance', e)} className="hover:text-[#089EC2] dark:hover:text-[#2DD4F0] transition-colors">Video & Surveillance Solutions</a></li>
              <li><a href="/solutions/defence-advanced-vision" onClick={(e) => navigateTo('/solutions/defence-advanced-vision', e)} className="hover:text-[#089EC2] dark:hover:text-[#2DD4F0] transition-colors">Defence & Advanced Vision Solutions</a></li>
            </ul>
          </div>

          {/* Links Column 3: Engineering & Company (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#089EC2] dark:text-[#2DD4F0] font-bold">
              ENGINEERING & COMPANY
            </h4>
            <ul className="space-y-2 text-xs text-[#52627C] dark:text-[#AAB6D0]">
              <li><a href="/#engineering-capabilities" onClick={(e) => navigateTo('/#engineering-capabilities', e)} className="hover:text-[#089EC2] dark:hover:text-[#2DD4F0] transition-colors">Hardware Design & Development</a></li>
              <li><a href="/#engineering-capabilities" onClick={(e) => navigateTo('/#engineering-capabilities', e)} className="hover:text-[#089EC2] dark:hover:text-[#2DD4F0] transition-colors">Linux / Yocto BSP & Driver Development</a></li>
              <li><a href="/#engineering-capabilities" onClick={(e) => navigateTo('/#engineering-capabilities', e)} className="hover:text-[#089EC2] dark:hover:text-[#2DD4F0] transition-colors">Camera & Multimedia Integration</a></li>
              <li><a href="/#engineering-capabilities" onClick={(e) => navigateTo('/#engineering-capabilities', e)} className="hover:text-[#089EC2] dark:hover:text-[#2DD4F0] transition-colors">Edge AI Application Development</a></li>
              <li><a href="/about-us" onClick={(e) => navigateTo('/about-us', e)} className="hover:text-[#089EC2] dark:hover:text-[#2DD4F0] transition-colors">About Us</a></li>
              <li><a href="/contact-us" onClick={(e) => navigateTo('/contact-us', e)} className="hover:text-[#089EC2] dark:hover:text-[#2DD4F0] transition-colors">Contact</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Compliance & Copyright Row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-white/40">
            <span>&copy; 2026 AIEGX. All rights reserved.</span>
            <span className="text-slate-400 dark:text-white/20">|</span>
            <a href="/privacy-policy" onClick={(e) => navigateTo('/privacy-policy', e)} className="hover:text-slate-900 dark:hover:text-white transition-colors">Privacy Policy</a>
          </div>

        </div>

      </div>
    </footer>
  );
}
