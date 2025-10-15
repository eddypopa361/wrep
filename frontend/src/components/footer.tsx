import React from "react";
import { LOGO_SRC } from "./ui";
export default function Footer() {
  return (
    <footer className="relative z-[80] mt-16 bg-black/80 backdrop-blur-sm border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-10">
          <div className="max-w-sm">
            <img src={LOGO_SRC} alt="WREP" className="h-8 w-auto" />
            <p className="mt-5 text-base leading-7 text-white/75 font-sans">Your go-to source for high-quality products at unbeatable prices.</p>
          </div>
          <div><h4 className="mb-3 text-xl font-semibold text-white font-sans">Shop</h4>
            <ul className="space-y-2 text-base text-white/80 font-sans">
              <li><a href="/#best-sellers" className="hover:text-white">Best Sellers</a></li>
              <li><a href="/products" className="hover:text-white">Shoes</a></li>
              <li><a href="/products" className="hover:text-white">Clothing</a></li>
              <li><a href="/products" className="hover:text-white">Accessories</a></li>
            </ul></div>
          <div><h4 className="mb-3 text-xl font-semibold text-white font-sans">How To Order</h4>
            <ul className="space-y-2 text-base text-white/80 font-sans">
              <li><a href="/faq" className="hover:text-white">FAQ</a></li>
              <li><a href="/how-to" className="hover:text-white">How to Order</a></li>
              <li><a href="/docs" className="hover:text-white">Documentation</a></li>
            </ul></div>
          <div><h4 className="mb-3 text-xl font-semibold text-white font-sans">Legal</h4>
            <ul className="space-y-2 text-base text-white/80 font-sans">
              <li><a href="/terms" className="hover:text-white">Terms of Service</a></li>
              <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
            </ul></div>
        </div>
        <div className="my-8 h-px w-full bg-white/10" />
        <div className="flex flex-col items-center justify-center gap-2 text-sm text-white/70 font-sans">
          <div className="flex items-center gap-2">
            <span>© 2025</span><img src={LOGO_SRC} alt="WREP" className="mx-1 inline h-5 w-auto align-[-2px]" /><span>All rights reserved.</span>
          </div>
          <div><strong>Designed &amp; Developed by </strong><a className="font-bold text-[#ca2a12] hover:underline" href="https://carlos.sapphiresociety.ro" target="_blank" rel="noreferrer">CARLOS</a>.</div>
        </div>
      </div>
    </footer>
  );
}
