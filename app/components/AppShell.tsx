"use client";

import React, { Suspense } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";

function ShellContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isWatchPage = pathname?.startsWith("/watch");

  if (isWatchPage) {
    return <main className="flex-1 bg-black">{children}</main>;
  }

  return (
    <>
      <Navbar />
      <div className="flex-1 flex flex-col">{children}</div>
      <Footer />
    </>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={<div className="min-h-screen bg-black text-white">{children}</div>}>
        <ShellContent>{children}</ShellContent>
      </Suspense>
    </MotionConfig>
  );
}
