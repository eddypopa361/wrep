import React, { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { LOGO_SRC, cn } from "./ui";

function NavbarContainer({ children, className="" }: { children: React.ReactNode; className?: string }) {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (latest) => setVisible(latest > 20));
  return (
    <motion.div className={cn("fixed inset-x-0 top-4 md:top-5 lg:top-6 z-[70] w-full", className)}>
      {React.Children.map(children, (child) =>
        React.isValidElement(child) ? React.cloneElement(child as any, { visible }) : child
      )}
    </motion.div>
  );
}
function NavBody({ children, className="", visible=false }: { children: React.ReactNode; className?: string; visible?: boolean }) {
  return (
    <motion.div animate={{ backdropFilter: visible ? "blur(8px)" : "none", y: visible ? 6 : 0 }}
      transition={{ type:"spring", stiffness:220, damping:40 }}
      className={cn("relative mx-auto hidden w-full max-w-7xl items-center justify-between rounded-full border border-white/10 px-4 py-2 lg:flex overflow-hidden", className)}>
      {children}
    </motion.div>
  );
}
function NavItems({ items }: { items: {name:string; link:string}[] }) {
  return (
    <div className="absolute inset-0 hidden lg:flex items-center justify-center gap-2 text-sm">
      {items.map((it,i)=>(<a key={i} href={it.link} className="px-4 py-2 text-neutral-300 hover:text-white">{it.name}</a>))}
    </div>
  );
}
function NavbarLogo() { return (<a href="/" className="relative z-20 mr-4 flex items-center px-2 py-1"><img src={LOGO_SRC} alt="logo" className="h-8 w-auto object-contain"/></a>); }
function MobileNav({ children, className="" }: { children: React.ReactNode; className?: string }) { return <div className={cn("relative z-50 mx-auto flex w-full max-w-[calc(100vw-2rem)] flex-col items-center bg-transparent px-0 py-2 lg:hidden rounded-full", className)}>{children}</div>; }
function MobileNavHeader({ children }: { children: React.ReactNode }) { return <div className="flex w-full items-center justify-between">{children}</div>; }
function MobileNavMenu({ isOpen, children }: { isOpen: boolean; children: React.ReactNode }) { return isOpen ? <div className="absolute inset-x-0 top-16 z-50 flex w-full flex-col items-start gap-4 rounded-lg bg-neutral-950 px-4 py-8">{children}</div> : null; }

export default function Navbar() {
  const navItems = [
    { name: "HOME", link: "/" },
    { name: "PRODUCTS", link: "/products" },
    { name: "BEST SELLERS", link: "/#best-sellers" },
    { name: "HOW TO", link: "/how-to" },
    { name: "FAQ", link: "/faq" },
  ];
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative w-full">
      <NavbarContainer>
        <NavBody>
          <NavbarLogo />
          <NavItems items={navItems} />
          <div className="flex items-center gap-4">
            <motion.a href="https://cnfans.com/register/?ref=37818"
              className="px-5 py-2 rounded-full border-2 border-[#ca2a12]/60 bg-[#ca2a12]/10 text-white text-sm font-semibold inline-flex items-center justify-center backdrop-blur-sm"
              initial={{ boxShadow: "0 0 0px rgba(202,42,18,0.0)" }}
              animate={{ boxShadow:["0 0 0px rgba(202,42,18,0.0)","0 0 22px rgba(202,42,18,0.55)","0 0 0px rgba(202,42,18,0.0)"] }}
              transition={{ duration:3.2, repeat:Infinity, ease:"easeInOut" }}
            >CNFANS Register</motion.a>
          </div>
        </NavBody>

        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            {isOpen ? <X className="text-white" onClick={()=>setIsOpen(false)}/> : <Menu className="text-white" onClick={()=>setIsOpen(true)}/>}
          </MobileNavHeader>
          <MobileNavMenu isOpen={isOpen}>
            {navItems.map((it,i)=>(<a key={i} href={it.link} onClick={()=>setIsOpen(false)} className="text-white/90">{it.name}</a>))}
            <a href="https://cnfans.com/register/?ref=37818" onClick={()=>setIsOpen(false)}
              className="w-full px-5 py-2 rounded-full border-2 border-[#ca2a12]/60 bg-[#ca2a12]/15 text-white text-sm font-semibold inline-flex items-center justify-center backdrop-blur-sm"
            >CNFANS Register</a>
          </MobileNavMenu>
        </MobileNav>
      </NavbarContainer>
    </div>
  );
}
