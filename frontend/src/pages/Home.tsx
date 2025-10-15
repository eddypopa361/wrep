import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { SiteBackground } from "../components/ui";

export default function Home(){
  return (
    <main className="relative min-h-screen bg-black text-white">
      <SiteBackground/>
      <Navbar/>
      <section className="min-h-[60vh] grid place-items-center pt-24">
        <div className="text-center max-w-2xl">
          <img src="https://i.imgur.com/rseimW3.jpg" className="mx-auto h-40 w-auto mb-6" alt="WREP"/>
          <h1 className="text-4xl font-extrabold mb-2">Welcome to WREP</h1>
          <p className="text-white/75">Discover curated finds, direct links to trusted agents, and $129 coupons for new users.</p>
          <div className="mt-6 flex gap-3 justify-center">
            <a href="/products" className="px-5 py-2 rounded-full border-2 border-[#ca2a12]/60 bg-[#ca2a12]/10">Explore Products</a>
            <a href="https://cnfans.com/register/?ref=37818" className="px-5 py-2 rounded-full border border-white/20">Get $129 Coupons</a>
          </div>
        </div>
      </section>
      <Footer/>
    </main>
  );
}
