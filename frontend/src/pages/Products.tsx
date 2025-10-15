import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { SiteBackground } from "../components/ui";

const BRAND = "#ca2a12";

const CATEGORY_DATA = [
  { slug: "all", name: "All", icon: "✨" },
  { slug: "trending", name: "Trending Now", icon: "🔥" },
  { slug: "latest", name: "Latest Finds", icon: "⏰" },
  { slug: "shoes", name: "Shoes", icon: "👟" },
  { slug: "tshirt-shorts", name: "T-shirt and Shorts", icon: "👕" },
  { slug: "hoodies-pants", name: "Hoodies and Pants", icon: "🧥" },
  { slug: "coats-jackets", name: "Coats and Jackets", icon: "🧥" },
  { slug: "accessories", name: "Accessories", icon: "👜" },
  { slug: "electronics", name: "Electronic products", icon: "🎧" },
  { slug: "perfumes", name: "Perfumes", icon: "🧴" },
  { slug: "women", name: "Women", icon: "👩" },
];

const SUBCATEGORY_DATA = [
  { category: "accessories", name: "Bags", image: "https://images.unsplash.com/photo-1548032885-b5e38734688a?q=80&w=800&auto=format&fit=crop" },
  { category: "accessories", name: "Belts", image: "https://images.unsplash.com/photo-1592875209360-5e1b0d337f66?q=80&w=800&auto=format&fit=crop" },
  { category: "shoes", name: "Sneakers", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop" },
];

export default function ProductsPage(){
  const [query,setQuery]=useState("");
  const [active,setActive]=useState(CATEGORY_DATA[0].slug);

  const visibleSubcats = useMemo(()=>{
    const base = active==="all"? SUBCATEGORY_DATA : SUBCATEGORY_DATA.filter(s=>s.category===active);
    if(!query.trim()) return base;
    const q=query.toLowerCase();
    return base.filter(s=>s.name.toLowerCase().includes(q));
  },[active,query]);

  return (
    <main className="relative min-h-screen bg-black text-white">
      <SiteBackground/>
      <Navbar/>

      <section className="relative z-10 mx-auto max-w-6xl px-6 pt-24">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">All Products</h1>
          <p className="mt-3 text-white/70">Browse our complete collection of premium quality products</p>
        </div>
        <div className="mx-auto mt-8 max-w-3xl">
          <div className="relative rounded-2xl border border-[rgba(202,42,18,0.35)] bg-black/60 p-2 shadow-[0_0_24px_rgba(202,42,18,0.15)] backdrop-blur">
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <Search className="h-5 w-5 text-white/60"/>
              <input className="w-full bg-transparent text-sm outline-none placeholder:text-white/50"
                placeholder="Search products by name or brand…" value={query} onChange={e=>setQuery(e.target.value)} />
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto mt-10 max-w-6xl px-6 pb-20">
        <div className="rounded-3xl border border-[rgba(202,42,18,0.35)] bg-gradient-to-b from-white/5 to-white/[0.02] p-6 shadow-[0_0_40px_rgba(202,42,18,0.12)]">
          <h2 className="px-2 text-center text-lg font-semibold text-white/90">Filter by Category</h2>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {CATEGORY_DATA.map(cat=>{
              const activeState = active===cat.slug;
              return (
                <button key={cat.slug} onClick={()=>setActive(cat.slug)}
                  className={`group relative flex items-center gap-3 rounded-2xl border p-4 text-left transition ${activeState? "border-[rgba(202,42,18,0.5)] bg-[rgba(202,42,18,0.12)] shadow-[0_0_18px_rgba(202,42,18,0.28)]" : "border-white/10 bg-black/60 hover:bg-white/5"}`}>
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-black/60 text-xl">{cat.icon}</span>
                  <span className="text-sm font-medium">{cat.name}</span>
                  {activeState && <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full" style={{backgroundColor:BRAND, boxShadow:`0 0 14px ${BRAND}`}}/>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visibleSubcats.map(s=>(
              <motion.a key={s.category+s.name} href={`/products?cat=${encodeURIComponent(active)}&sub=${encodeURIComponent(s.name)}`}
                layout initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-black/40 to-black/80">
                <div className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full" style={{backgroundColor:BRAND, boxShadow:`0 0 14px ${BRAND}`}}/>
                <div className="relative h-40 w-full">
                  <img src={s.image} alt={s.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"/>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-transparent"/>
                </div>
                <div className="flex items-center justify-between p-4">
                  <h3 className="text-base font-semibold">{s.name}</h3>
                  <span className="rounded-full px-3 py-1 text-xs font-semibold text-white" style={{background:`linear-gradient(180deg, ${BRAND}, rgba(202,42,18,0.85))`}}>View</span>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>
      </section>

      <Footer/>
    </main>
  );
}
