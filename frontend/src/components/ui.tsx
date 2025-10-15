import React, { type ElementType, type ComponentPropsWithoutRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

export const LOGO_SRC = "https://i.imgur.com/rseimW3.jpg";
export const BRAND = "#ca2a12";
export function cn(...classes: Array<string | false | null | undefined>) { return classes.filter(Boolean).join(" "); }

export function SiteBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas gl={{ alpha: true }} style={{ background: "transparent" }} className="absolute inset-0 !pointer-events-none">
        <Stars radius={80} count={4000} factor={4} fade speed={0.6} />
      </Canvas>
    </div>
  );
}
