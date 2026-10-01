"use client";

import { usePathname } from "next/navigation";

/** Masque le chrome du site (navbar, footer) sur l'espace privé /toolsbox. */
export function HideOnToolbox({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/toolsbox")) return null;
  return <>{children}</>;
}
