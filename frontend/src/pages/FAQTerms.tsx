import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { SiteBackground } from "../components/ui";

export default function FAQTerms(){
  return (
    <main className="relative min-h-screen bg-black text-white">
      <SiteBackground/>
      <Navbar/>
      <section className="pt-24 px-6 mx-auto max-w-5xl">
        <h1 className="text-center text-3xl md:text-5xl font-extrabold mb-10">FAQ</h1>
        <div className="space-y-4">
          {["What is WREP?","How do I get the $129 coupons?","Do you ship orders?","Are products authentic?"].map((q,i)=>(
            <div key={i} className="rounded-2xl bg-gradient-to-b from-[#ca2a12]/50 via-[#ca2a12]/10 to-transparent p-[1px] shadow-[0_0_14px_rgba(202,42,18,0.18)]">
              <div className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-black/40 to-black/80 p-6">
                <div className="absolute right-4 top-4 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "#ca2a12", boxShadow: "0 0 14px #ca2a12"}} />
                <h3 className="text-xl font-bold">{q}</h3>
                <p className="mt-2 text-white/75">Answer content goes here, matching the visual style you approved.</p>
              </div>
            </div>
          ))}
        </div>

        <h2 className="text-center text-3xl font-extrabold mt-16 mb-6">Terms of Use</h2>
        <div className="relative rounded-3xl border border-[#ca2a12] shadow-[0_0_20px_rgba(202,42,18,0.08)]">
          <div className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.03] p-8 md:p-12 backdrop-blur-sm">
            <ul className="list-disc pl-6 space-y-3 text-white/85">
              <li>WREP is a showcase platform and does not sell products directly.</li>
              <li>We are not responsible for transactions conducted on third-party websites.</li>
              <li>Product availability, pricing, and shipping are determined by individual sellers.</li>
              <li>WREP makes no warranties regarding the quality or authenticity of products.</li>
              <li>Users are responsible for ensuring compliance with local laws regarding replica products.</li>
            </ul>
            <p className="mt-6 text-white/70">For our full terms of service and privacy policy, please visit the respective pages linked in the footer.</p>
          </div>
        </div>

        <h2 className="text-center text-3xl font-extrabold mt-16 mb-6">Privacy Policy</h2>
        <div className="relative rounded-3xl border border-[#ca2a12] shadow-[0_0_20px_rgba(202,42,18,0.08)]">
          <div className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.03] p-8 md:p-12 backdrop-blur-sm">
            <p className="text-white/80 mb-4">Last updated: August 3, 2025</p>
            <p className="text-white/85">For questions, contact: <a className="text-[#ca2a12] underline" href="mailto:moggetogge@gmail.com">moggetogge@gmail.com</a></p>
          </div>
        </div>
      </section>
      <Footer/>
    </main>
  );
}
