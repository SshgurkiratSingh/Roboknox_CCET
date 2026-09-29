"use client";

import React from "react";
import { usePathname } from "next/navigation";

export function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "";
  const isOpenday = pathname.startsWith("/openday");

  return (
    <div className={isOpenday ? "" : "pt-32"}>
      {children}
    </div>
  );
}
